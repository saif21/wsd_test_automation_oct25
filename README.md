The following framework is build using playwright with typescript. 
The page object mode (POM) is followed

The tests are developed under the TestPlaywright -> tests folder
The pages are developed under the PageFiles -> Search module and basepage.page.ts file

The basepage.page.ts file is used for keeping common methods which could be used accross the framework. Though all the common methods are not included right now.

The testRunner.bat is used to execute the tests where the search parameters could be given dynamically, also we can control environments, and other parameters from it. Shell script would be prepared later on.

To install and run the tests, one should clone the repo and open it in a editor. Open the terminal and give command ".\testRunner.bat"

Future work: We can add more assertions for not finding flights and API errors. We could imporve the locator qualities and make the locators more dynamic.

The framwork is only for the web automation.