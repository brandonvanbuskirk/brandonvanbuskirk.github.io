// Keep topic links useful when their destination is a collapsed FAQ.
function revealLinkedAnswer(hash = window.location.hash) {
  const answer = document.getElementById(hash.slice(1));
  if (answer instanceof HTMLDetailsElement) {
    answer.open = true;
  }
}
window.addEventListener('hashchange', () => revealLinkedAnswer());
for (const link of document.querySelectorAll('.topic-nav a')) {
  link.addEventListener('click', () => revealLinkedAnswer(link.hash));
}
revealLinkedAnswer();
