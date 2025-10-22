import { Page, BrowserContext } from "@playwright/test"

export default class BasePage {

    constructor(public page: Page, public context: BrowserContext) {
    }

    public async navigate_to_site(url: string) {
        await this.page.goto(url);
    }

    public async wait_until_page_load() {
        await this.page.waitForLoadState('load')
    }

    public async wait_for_timeout(milliseconds: number) {
        await this.page.waitForTimeout(milliseconds);
    }

    public async press_key(key: string) {
        await this.page.keyboard.press(key);
    }

    public async is_element_visible(locator: string, timeout = 5000): Promise<boolean> {
        try {
            await this.page.waitForSelector(locator, { state: 'visible', timeout });
            return true;
        } catch {
            return false;
        }
    }
}
