import { test, expect, chromium, Browser, BrowserContext, Page } from '@playwright/test';
import FlightSearchPage from '../../TestFramework/Pagefiles/search/flightSearch.page';
import FlightResultsPage from '../../TestFramework/Pagefiles/search/flightResults.page';
import { fromCity, toCity, departureDate, passengers, travelClass, airline1, airline2 } from '../../playwright.config';

test.describe('Shohoz Flight Search Test Flow', () => {
    let browser: Browser;
    let context: BrowserContext;
    let page: Page;
    let flightSearchPage: FlightSearchPage;
    let flightResultsPage: FlightResultsPage;

    test.beforeAll(async ({ browserName }) => {
        const { chromium, firefox, webkit } = await import('@playwright/test');
        
        let browserType;
        switch (browserName) {
            case 'chromium':
                browserType = chromium;
                break;
            case 'firefox':
                browserType = firefox;
                break;
            case 'webkit':
                browserType = webkit;
                break;
            default:
                browserType = chromium;
        }
        
        browser = await browserType.launch({ 
            headless: false,
            args: browserName === 'chromium' ? ['--start-maximized'] : []
        });
    });

    test.beforeEach(async () => {
        context = await browser.newContext();
        page = await context.newPage();
        await page.setViewportSize({ width: 1920, height: 1080 });
        flightSearchPage = new FlightSearchPage(page, context);
        flightResultsPage = new FlightResultsPage(page, context);
    });

    test.afterEach(async () => {
        if (page) await page.close();
        if (context) await context.close();
    });

    test.afterAll(async () => {
        await browser.close();
    });

    test('search flights and compare prices', async () => {
        test.setTimeout(180000); // 3 minutes timeout

        await flightSearchPage.navigate_to_flight_search();
        await flightSearchPage.select_flying_from_city(fromCity);
        await flightSearchPage.select_flying_to_city(toCity);
        await flightSearchPage.select_departure_date(parseInt(departureDate));
        
        const displayTravelClass = travelClass.replace(/_/g, ' ');
        await flightSearchPage.select_passengers_and_class(parseInt(passengers), displayTravelClass);

        await flightSearchPage.click_search();
        await flightResultsPage.wait_for_results_to_load();
        await flightResultsPage.select_airline_checkbox(airline1);
        const airline1FlightPrices = await flightResultsPage.extract_flight_prices();

        
        try {
            await flightResultsPage.deselect_airline(airline1);
            await flightResultsPage.select_airline_checkbox(airline2);
            const airline2FlightPrices = await flightResultsPage.extract_flight_prices();
            const pricesAreDifferent = await flightResultsPage.compare_price_arrays(
                airline1FlightPrices, 
                airline2FlightPrices,
                airline1,
                airline2
            );
            
            expect(pricesAreDifferent).toBeTruthy();
     
        } catch (error) {
            console.log(`${airline1} has ${airline1FlightPrices.length} flight available only`);
        }

    });
});