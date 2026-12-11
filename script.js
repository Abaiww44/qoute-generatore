async function getQuote() {
  const data = await (await fetch('https://dummyjson.com/quotes/random')).json();
  text.textContent = data.quote;
  author.textContent = data.author;
  share.href = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(`${data.quote} — ${data.author}`);
}
getQuote();
