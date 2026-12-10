// Keep topic links useful when their destination is a collapsed FAQ.
function revealLinkedAnswer() {
  const id = window.location.hash.slice(1);
  const answer = document.getElementById(id);
  if (answer instanceof HTMLDetailsElement) {
    answer.open = true;
  }
}
window.addEventListener('hashchange', revealLinkedAnswer);
revealLinkedAnswer();
