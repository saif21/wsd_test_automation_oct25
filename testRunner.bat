@echo off

REM Set default values
SET FROM_CITY=CGP
SET TO_CITY=DAC
SET DEPARTURE_DATE=23
SET PASSENGERS=2
SET TRAVEL_CLASS=Premium_Economy
SET AIRLINE1=US-Bangla
SET AIRLINE2=Novoair
SET BROWSER_NAME=chromium
SET BASE_URL=https://www.shohoz.com

REM Check if params are given
if "%1" neq "" SET FROM_CITY=%1
if "%2" neq "" SET TO_CITY=%2
if "%3" neq "" SET DEPARTURE_DATE=%3
if "%4" neq "" SET PASSENGERS=%4
if "%5" neq "" SET TRAVEL_CLASS=%5
if "%6" neq "" SET AIRLINE1=%6
if "%7" neq "" SET AIRLINE2=%7
if "%8" neq "" SET BROWSER_NAME=%8
if "%9" neq "" SET BASE_URL=%9

SET DISPLAY_TRAVEL_CLASS=%TRAVEL_CLASS:_= %

SET ENVIRONMENT=Production
SET URL=%BASE_URL%/air-tickets

CALL npm install
CALL npx playwright install

echo Running Shohoz flight search and compare prices tests...

CALL npx playwright test TC01_shohoz_flight_search.spec.ts --headed --project=%BROWSER_NAME% --workers=1