// X / Twitter keyword filter for Shadowrocket
// 修改下面 keywords，包含这些词的 X 首页/搜索/列表推文会被隐藏

const keywords = [
  "马斯克",
  "特朗普",
  "币安",
  "空投",
  "抽奖",
  "Ai"
];

function includesKeyword(text) {
  if (!text || typeof text !== "string") return false;
  const lowerText = text.toLowerCase();
  return keywords.some(word => lowerText.includes(String(word).toLowerCase()));
}

function getByPath(obj, path) {
  try {
    return path.split(".").reduce((acc, key) => acc && acc[key], obj);
  } catch (_) {
    return undefined;
  }
}

function collectTweetTexts(obj) {
  const paths = [
    "content.itemContent.tweet_results.result.legacy.full_text",
    "content.itemContent.tweet_results.result.legacy.text",
    "content.itemContent.tweet_results.result.note_tweet.note_tweet_results.result.text",
    "item.itemContent.tweet_results.result.legacy.full_text",
    "item.itemContent.tweet_results.result.legacy.text",
    "item.itemContent.tweet_results.result.note_tweet.note_tweet_results.result.text",
    "tweet_results.result.legacy.full_text",
    "tweet_results.result.legacy.text",
    "tweet_results.result.note_tweet.note_tweet_results.result.text",
    "legacy.full_text",
    "legacy.text",
    "note_tweet.note_tweet_results.result.text",
    "full_text",
    "text"
  ];

  const texts = [];
  for (const path of paths) {
    const value = getByPath(obj, path);
    if (typeof value === "string") texts.push(value);
  }
  return texts;
}

function looksLikeTweetEntry(obj) {
  if (!obj || typeof obj !== "object") return false;

  const entryId = obj.entryId || obj.entry_id || obj.sortIndex || "";
  if (typeof entryId === "string" && /tweet|conversationthread|homeconversation/i.test(entryId)) return true;

  const typename =
    getByPath(obj, "content.itemContent.tweet_results.result.__typename") ||
    getByPath(obj, "item.itemContent.tweet_results.result.__typename") ||
    getByPath(obj, "tweet_results.result.__typename") ||
    obj.__typename;

  if (typeof typename === "string" && /tweet/i.test(typename)) return true;

  return collectTweetTexts(obj).length > 0;
}

function shouldRemove(obj) {
  if (!looksLikeTweetEntry(obj)) return false;
  const texts = collectTweetTexts(obj);
  return texts.some(includesKeyword);
}

function clean(value) {
  if (Array.isArray(value)) {
    return value
      .filter(item => !shouldRemove(item))
      .map(item => clean(item));
  }

  if (value && typeof value === "object") {
    for (const key of Object.keys(value)) {
      value[key] = clean(value[key]);
    }
  }

  return value;
}

try {
  if (!$response || !$response.body) {
    $done({});
  } else {
    const data = JSON.parse($response.body);
    const cleaned = clean(data);
    $done({ body: JSON.stringify(cleaned) });
  }
} catch (error) {
  $done({});
}
