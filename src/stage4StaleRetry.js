export function getStage4StaleRetryStatus() {
  return {
    status: 'older-commit',
    httpOnly: false,
  };
}