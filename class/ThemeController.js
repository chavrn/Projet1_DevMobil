export default class ThemeController {

    constructor({ button, follower, themes }) {
        this.button = button;
        this.follower = follower;
        this.themes = themes;
        this.currentIndex = 0;

        this.applyTheme();
        this.button.addEventListener("click", () => this.nextTheme());
    }

    getCurrentTheme() {
        return this.themes[this.currentIndex];
    }

    nextTheme() {
        this.currentIndex = (this.currentIndex + 1) % this.themes.length;
        this.applyTheme();
    }

    applyTheme() {
        const theme = this.getCurrentTheme();
        theme.player.position = this.follower.circle.position;
        this.follower.setCircle(theme.player);
        this.button.textContent = theme.buttonLabel;
    }

}