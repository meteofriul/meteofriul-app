function text(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function getApprovedDiscoverStory(record, language) {
  if (record?.discoverStoryReview?.it !== "approved"
    || record?.discoverStoryReview?.fur !== "approved") return null;

  const stories = ["it", "fur"].map((key) => ({
    title: text(record.discoverStory?.[key]?.title),
    body: text(record.discoverStory?.[key]?.text),
  }));
  if (stories.some((story) => !story.title || !story.body)) return null;
  return stories[language === "fur" ? 1 : 0];
}
