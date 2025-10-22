import { Page, BrowserContext } from "@playwright/test";
import BasePage from "../basepage.page";
import * as searchLocators from "../../../TestPlaywright/resources/Production/searchpageLocator.json";

export default class FlightSearchPage extends BasePage {
    
    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    public async navigate_to_flight_search() {
        await this.navigate_to_site("/air-tickets");
        await this.wait_until_page_load();
        await this.wait_for_timeout(2000);
        
        try {
            const allowButton = this.page.locator(searchLocators.popup_allow_button);
            await allowButton.waitFor({ state: 'visible', timeout: 10*1000 });
            await allowButton.click();
            await this.wait_for_timeout(2000);
        } catch (e) {
            console.log('No popup appeared');
        }
    }

    public async select_flying_from_city(city: string) {
        await this.page.locator(searchLocators.flying_from_section).click();
        await this.wait_for_timeout(1000);
        await this.page.locator(searchLocators.flying_from_input).fill(city);
        await this.wait_for_timeout(1500);
        const cityOption = this.page.getByText(new RegExp(`${city}.*Bangladesh`, 'i')).first();
        await cityOption.click();
        await this.wait_for_timeout(500);
    }

    public async select_flying_to_city(city: string) {
        await this.page.locator(searchLocators.flying_to_section).click();
        await this.wait_for_timeout(1000);
        await this.page.locator(searchLocators.flying_to_input).fill(city);
        await this.wait_for_timeout(1500);
        const cityOption = this.page.getByText(new RegExp(`${city}.*Bangladesh`, 'i')).nth(2);
        await cityOption.click();
        await this.wait_for_timeout(500);
    }

    public async select_departure_date(dayOfMonth: number) {
        await this.page.locator(searchLocators.journey_date_input).click();
        await this.wait_for_timeout(1500);
        const dateOption = searchLocators.date_option_template.replace('{{day}}', dayOfMonth.toString());
        await this.page.locator(dateOption).click();
        await this.wait_for_timeout(500);
    }

    public async select_passengers_and_class(adults: number, travelClass: string) {
        await this.page.locator(searchLocators.traveler_class_button).click();
        await this.wait_for_timeout(1000);
        const classButton = this.page.getByRole('button', { name: travelClass, exact: true });
        await classButton.click();
        await this.wait_for_timeout(500);
        
        for (let i = 1; i < adults; i++) {
            await this.page.getByRole('button', { name: '+' }).first().click();
            await this.wait_for_timeout(300);
        }
        
        await this.page.locator(searchLocators.done_button).click();
        await this.wait_for_timeout(500);
    }

    public async click_search() {
        await this.page.locator(searchLocators.search_button).click();
        await this.wait_for_timeout(5000);
    }
}
