/* Settings for the game.
 * siteUrl:   the public GitHub Pages version (quick check, browser speech input).
 * classUrl:  the claude.ai version with the AI judge. Leave empty to hide the link.
 * scriptUrl: the class Google Apps Script web app URL (ends in /exec). It saves each finished
 *            activity to the score sheet and, once it has an Anthropic API key, runs the
 *            AI judge. Leave empty to turn both off. Setup steps are in apps-script/Code.gs.
 * googleClientId: OAuth client ID for the teacher's "Sign in with Google" on the dashboard and
 *            marking pages. It is public by design; the class script decides which account is allowed. */
window.QUEST_CONFIG = {
  siteUrl: "https://sang-ute.github.io/ielts-bich-game/",
  classUrl: "https://claude.ai/artifact/WfkyKywkapCviNqJuL7cLR",
  scriptUrl: "https://script.google.com/macros/s/AKfycbyR33xlWsmj4qtN9EWUGZ0FSfPUlt5Mu7Cb4ZAs8or7O2VP8bksYOnnG_5rIlgHegINdQ/exec",
  googleClientId: "1050068600489-eteklai2nhfn6ieok37740h9irlfchhb.apps.googleusercontent.com"
};
