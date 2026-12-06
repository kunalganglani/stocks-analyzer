// Commit message rules for this repo, checked by .githooks/commit-msg (commitlint).
// This repo writes commit subjects as plain sentences, so there is no feat:/fix: format rule.

// Rejects AI attribution lines: no "Co-Authored-By: <AI tool>" and no "Generated with/by <AI tool>".
const AI_LINE = /^\s*(co-authored-by:.*\b(claude|anthropic|copilot|chatgpt|openai|gemini|cursor|codex|devin)\b|.*\bgenerated (with|by)\b.*\b(claude|ai|copilot|chatgpt|gemini|cursor|codex)\b)/im;
const noAiAttribution = {
  rules: {
    'no-ai-attribution': ({ raw }) => [!AI_LINE.test(raw), 'remove the AI co-author / generated-by line'],
  },
};

export default {
  plugins: [noAiAttribution],
  rules: {
    'header-min-length': [2, 'always', 10],
    'header-max-length': [2, 'always', 150],
    'header-full-stop': [2, 'never', '.'],
    'header-trim': [2, 'always'],
    'body-leading-blank': [2, 'always'],
    'no-ai-attribution': [2, 'always'],
  },
};
