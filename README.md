# KnpTaste Front

## Goal

This KnpTaste is focused on using
react-testing-library in a react-redux environment, and on discovering graphql with Apollo Client.

## Workflow

After each todo chapter, create a PR and assign github user lcouellan as reviewer.
Name your branches and commits following semantic commit and semantic PR guidelines.

## TO-DO

### Chapter 1 : Bootstrap and setup your first react-testing-library

- Bootstrap a react application with create-react-app in this repo
- Setup redux with redux-toolkit and redux-saga
- Write a first react-testing-library test that expect to run the app and find the text "hello word"
- Implement a simple page that display "hello world"
- Write a second test that expect to find a button, that click on the button, then expect to find the text "goodbye world"
- Implement the code to make the test pass

### Chapter 2 : Add some side-effects that should not run during your tests

- Write a test that expect to find a button with the label "Fetch cat facts", and that expect to see some loading message
  after clicking the button
- Implement this behavior, by calling https://catfact.ninja/ on button click
- Make sure your effect middleware is not wired in your test app, fetch should not be called in your test suite
- In your test, after clicking the button and ensure the loading message is showing, push manually some data to mimic
  the api response, assert that a list of fact is showing and that the loading message disappear.
- Write a test that expect to find an error message when the action "fetchFactsFailed" is triggered
- Implement this behavior, make your effect dispatch this action if cat-fact api failed to return cat facts.

### Chapter 3 : Discovering graphql

- Display a list of Star Wars movies using this API : https://studio.apollographql.com/public/star-wars-swapi/variant/current/home (all queries and types available are documented in this graphql playground)
- Add a form with a text input : on submit, use the value in a search query to the same API. Display the 5 first results.
- Empty state, loading state, and error state should be implemented.
- Test all of this with react-testing-library

### BONUS : Apollo Client

Bootstrap a new react app, and do chapter 3 again, this time using Apollo Client instead of Redux.


## React Native

The same chapters can be done in a React Native environment.
- Installation of android studio
  - https://docs.expo.dev/workflow/android-studio-emulator/
- init react app with expo
  - https://docs.expo.dev/tutorial/create-your-first-app/

from this fresh start, there is a lot a boilerplates were I did a look up to, but i quickly removed all of this to start from a clean slate, using the given clean up script.
Then, I picked /features from the pokemon branch, and adapted it by:
- rewriting html into react native components
- removing all the css and replacing it with react native stylesheets
- removing all of the html components tests
- Rewrite index.tsx and _layout.tsx
  - _layout.tsx is the main wrapper of the app, it should includes the provider, and all pages components
  - index.tsx is the entry point of the app, and is a simple component
