import { Page, BrowserContext } from "@playwright/test";
import BasePage from "../basepage.page";
import * as resultLocators from "../../../TestPlaywright/resources/Production/resultPageLocator.json";

export default class FlightResultsPage extends BasePage {
    
    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    public async wait_for_results_to_load() {
        await this.wait_for_timeout(3000);
        await this.wait_until_page_load();
    }

    public async select_airline_checkbox(airlineName: string) {
        await this.wait_for_timeout(2000);
        const checkbox = this.page.getByRole('checkbox', { name: new RegExp(airlineName, 'i') });
        await checkbox.check({ timeout: 10000 });
        await this.wait_for_timeout(3000);
        await this.wait_until_page_load();
    }

    public async deselect_airline(airlineName: string) {
        await this.wait_for_timeout(1000);
        const checkbox = this.page.getByRole('checkbox', { name: new RegExp(airlineName, 'i') });
        await checkbox.uncheck({ timeout: 10000 });
        await this.wait_for_timeout(3000);
        await this.wait_until_page_load();
    }

    public async extract_flight_prices(): Promise<number[]> {
        try {
            await this.wait_for_timeout(2000);
            
            const flightCards = await this.page.locator(resultLocators.flight_card).filter({ hasText: '৳' }).all();
            const prices: number[] = [];

            for (const card of flightCards) {
                const priceElements = await card.locator(resultLocators.price_element).all();
                
                for (const element of priceElements) {
                    const parentTag = await element.evaluate(el => el.parentElement?.tagName.toLowerCase());
                    const textDecoration = await element.evaluate(el => window.getComputedStyle(el).textDecoration);
                    
                    if (parentTag === resultLocators.strikethrough_price || textDecoration.includes('line-through')) {
                        continue;
                    }
                    
                    const priceText = await element.textContent();
                    if (priceText) {
                        const priceNum = this.extract_numeric_price(priceText);
                        if (priceNum >= 10000 && priceNum <= 100000) {
                            prices.push(priceNum);
                            break;
                        }
                    }
                }
            }
            
            
            return prices;
        } catch (error) {
            console.error(`Failed to extract flight prices`, error);
            return [];
        }
    }

    private extract_numeric_price(priceStr: string): number {
        const cleaned = priceStr.replace(/[^0-9]/g, '');
        return cleaned ? parseInt(cleaned) : 0;
    }

    public async compare_price_arrays(array1: number[], array2: number[], airline1: string, airline2: string): Promise<boolean> {
        console.log(`${airline1}:`, array1);
        console.log(`${airline2}:`, array2);

        const arraysAreDifferent = JSON.stringify(array1.sort()) !== JSON.stringify(array2.sort());
        return arraysAreDifferent;
    }
}
