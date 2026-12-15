import type { SessionEntry } from '@earendil-works/pi-coding-agent';
import { CODEX_PROVIDER } from '../provider.ts';

const CREDITS_PER_MILLION_TOKENS = 1_000_000;
const SERVICE_TIER_DIAGNOSTIC = 'codex-service-tier';

type ServiceTier = 'default' | 'priority';

interface RateCard {
  input: number;
  cachedInput: number;
  output: number;
}

interface UsageLike {
  input?: unknown;
  cacheRead?: unknown;
  output?: unknown;
}

interface DiagnosticLike {
  type?: unknown;
  details?: unknown;
}

interface AssistantMessageLike {
  role?: unknown;
  provider?: unknown;
  model?: unknown;
  usage?: UsageLike;
  diagnostics?: DiagnosticLike[];
}

export interface SessionModelCreditUsage {
  model: string;
  inputTokens?: number;
  cachedInputTokens?: number;
  outputTokens?: number;
  inputCredits: number;
  cachedInputCredits: number;
  outputCredits: number;
  credits: number;
  responses: number;
  priorityResponses: number;
  priced: boolean;
}

export interface SessionCreditUsage {
  totalCredits: number;
  responseCount: number;
  compactionCount: number;
  models: SessionModelCreditUsage[];
}

const RATE_CARDS: Readonly<Record<string, RateCard>> = {
  'gpt-6.3-astra': { input: 200, cachedInput: 10, output: 1000 },
  'gpt-6.2-astra': { input: 200, cachedInput: 10, output: 1000 },
  'gpt-6.2-sol': { input: 50, cachedInput: 2.5, output: 250 },
  'gpt-6-astra': { input: 250, cachedInput: 25, output: 1250 },
  'gpt-6-sol': { input: 50, cachedInput: 5, output: 250 },
  'gpt-6.1-sol': { input: 50, cachedInput: 2.5, output: 250 },
  'gpt-6.1-terra': { input: 25, cachedInput: 1.25, output: 125 },
  'gpt-6-luna': { input: 2.5, cachedInput: 0.25, output: 12.5 },
  'gpt-5.6-sol': { input: 100, cachedInput: 10, output: 500 },
  'gpt-5.6-terra': { input: 50, cachedInput: 5, output: 300 },
  'gpt-5.6-luna': { input: 5, cachedInput: 0.5, output: 30 },
  'gpt-5.5': { input: 125, cachedInput: 12.5, output: 750 },
  'gpt-5.5-cyber': { input: 312.5, cachedInput: 31.25, output: 1875 },
  'gpt-5.3-codex': { input: 43.75, cachedInput: 4.375, output: 350 },
  'gpt-5.2': { input: 43.75, cachedInput: 4.375, output: 350 },
};

function finiteNonNegative(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
    ? value
    : 0;
}

function getDiagnosticServiceTier(
  diagnostics: DiagnosticLike[] | undefined
): ServiceTier {
  if (!diagnostics) return 'default';

  for (const diagnostic of [...diagnostics].reverse()) {
    if (diagnostic.type !== SERVICE_TIER_DIAGNOSTIC) continue;
    if (!diagnostic.details || typeof diagnostic.details !== 'object') {
      continue;
    }

    const details = diagnostic.details as {
      serviceTier?: unknown;
      source?: unknown;
    };
    if (details.source !== undefined && details.source !== 'requested') {
      continue;
    }
    if (details.serviceTier === 'priority') return 'priority';
    if (details.serviceTier === 'default') return 'default';
  }

  return 'default';
}

const FAST_MODE_MODELS = new Set([
  'gpt-6.3-astra',
  'gpt-6.2-astra',
  'gpt-6.2-sol',
  'gpt-6.1-terra',
  'gpt-6.1-sol',
  'gpt-6-astra',
  'gpt-6-sol',
  'gpt-6-luna',
]);

function priorityMultiplier(model: string): number {
  return FAST_MODE_MODELS.has(model) ? 2 : 1;
}

function estimateResponseCredits(
  model: string,
  usage: UsageLike,
  serviceTier: ServiceTier
): Pick<
  SessionModelCreditUsage,
  'inputCredits' | 'cachedInputCredits' | 'outputCredits' | 'credits'
> {
  const rateCard = RATE_CARDS[model];
  if (!rateCard) {
    return {
      inputCredits: 0,
      cachedInputCredits: 0,
      outputCredits: 0,
      credits: 0,
    };
  }

  const multiplier = serviceTier === 'priority' ? priorityMultiplier(model) : 1;
  const inputCredits =
    (finiteNonNegative(usage.input) * rateCard.input * multiplier) /
    CREDITS_PER_MILLION_TOKENS;
  const cachedInputCredits =
    (finiteNonNegative(usage.cacheRead) * rateCard.cachedInput * multiplier) /
    CREDITS_PER_MILLION_TOKENS;
  const outputCredits =
    (finiteNonNegative(usage.output) * rateCard.output * multiplier) /
    CREDITS_PER_MILLION_TOKENS;

  return {
    inputCredits,
    cachedInputCredits,
    outputCredits,
    credits: inputCredits + cachedInputCredits + outputCredits,
  };
}

export function estimateSessionCredits(
  entries: readonly SessionEntry[]
): SessionCreditUsage {
  const models = new Map<string, SessionModelCreditUsage>();
  let responseCount = 0;
  let compactionCount = 0;

  for (const entry of entries) {
    if (entry.type === 'compaction') {
      compactionCount += 1;
      continue;
    }
    // Usage entries were added after the minimum supported Pi version.
    const usageEntry = entry as unknown as {
      type: string;
      provider?: unknown;
      model?: unknown;
      usage?: UsageLike;
    };
    const message =
      entry.type === 'message'
        ? (entry.message as AssistantMessageLike)
        : undefined;
    const isResponse = message?.role === 'assistant';
    const source = isResponse
      ? message
      : usageEntry.type === 'usage'
        ? usageEntry
        : undefined;
    if (!source || source.provider !== CODEX_PROVIDER) continue;

    if (isResponse) responseCount += 1;
    if (typeof source.model !== 'string') continue;

    const rateCard = RATE_CARDS[source.model];
    const responseUsage = source.usage ?? {};
    const inputTokens = finiteNonNegative(responseUsage.input);
    const cachedInputTokens = finiteNonNegative(responseUsage.cacheRead);
    const outputTokens = finiteNonNegative(responseUsage.output);
    const serviceTier = getDiagnosticServiceTier(message?.diagnostics);
    const credits = estimateResponseCredits(
      source.model,
      responseUsage,
      serviceTier
    );
    const current = models.get(source.model) ?? {
      model: source.model,
      inputTokens: 0,
      cachedInputTokens: 0,
      outputTokens: 0,
      inputCredits: 0,
      cachedInputCredits: 0,
      outputCredits: 0,
      credits: 0,
      responses: 0,
      priorityResponses: 0,
      priced: rateCard !== undefined,
    };
    current.inputTokens = (current.inputTokens ?? 0) + inputTokens;
    current.cachedInputTokens =
      (current.cachedInputTokens ?? 0) + cachedInputTokens;
    current.outputTokens = (current.outputTokens ?? 0) + outputTokens;
    current.inputCredits += credits.inputCredits;
    current.cachedInputCredits += credits.cachedInputCredits;
    current.outputCredits += credits.outputCredits;
    current.credits += credits.credits;
    if (isResponse) current.responses += 1;
    if (isResponse && serviceTier === 'priority')
      current.priorityResponses += 1;
    models.set(source.model, current);
  }

  return {
    totalCredits: [...models.values()].reduce(
      (total, model) => total + model.credits,
      0
    ),
    responseCount,
    compactionCount,
    models: [...models.values()].sort(
      (a, b) => b.credits - a.credits || a.model.localeCompare(b.model)
    ),
  };
}

export function formatSessionCreditSummary(
  usage: SessionCreditUsage,
  formatCredits: (value: number) => string
): string {
  const topModel = usage.models.find((model) => model.priced);
  const top = topModel ? ` · top ${topModel.model}` : '';
  const priorityResponses = usage.models.reduce(
    (total, model) => total + model.priorityResponses,
    0
  );
  const responseLabel = `${usage.responseCount} repl${usage.responseCount === 1 ? 'y' : 'ies'} (${priorityResponses} priority)`;
  const compactionLabel = `${usage.compactionCount} compaction${usage.compactionCount === 1 ? '' : 's'}`;
  return `Session: ~${formatCredits(usage.totalCredits)} credits · ${responseLabel} · ${compactionLabel}${top}`;
}
