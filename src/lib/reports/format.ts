const LEVELS: Record<string, number> = { easy: 1, medium: 2, hard: 3, insane: 4 };

export const difficultyLevel = (value?: string) => LEVELS[value?.toLowerCase() ?? ""] ?? 0;
export const DIFFICULTY_STEPS = 4;
