function getArticleText() {
  const article = document.querySelector("result").textContent

  return article
}

chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
  if (req.type === "GET_ARTICLE_TEXT") {
    const text = getArticleText()
    sendResponse({ text })
  }
})
