export const FAQ_DESIGN = [
  {
    question: 'I can’t find the right variable, what should I do?',
    answer: `
            If you can't find a variable, please follow these steps:
            </br></br>
            Try searching with different keywords, as we might have used a different taxonomy than you expected.
            </br>
            Switch to "dev mode" and click on "Variables" in the right panel, or go to the "Design Tokens" section in the Design Factory Portal. Here, you can see all existing variables and might find what you need.
            </br></br>
            If you still can't find the right variable, ask in the <a target="_blank" href="https://teams.microsoft.com/l/channel/19%3A4df92c241eac4d6eabd884830eabdb46%40thread.skype/Design%20Tokens?groupId=1ff908fc-ef5f-4666-8c63-b564173731d0&tenantId=b3f4f7c2-72ce-4192-aba4-d6c7719b5766">Design Tokens Teams channel (Amadeus only)</a> or <a href="mailto:DesignFactory@amadeus.com">email the Design Factory team</a>.
            </br></br>
            <ol>
              <li>If we forgot to create this variable, we will add it to the file.</li>
              <li>If this is a specific variable for your design, you can add it locally to your file.</li>
            </ol>
    `
  },
  {
    question: 'How can I create some local variables in my design and link them to existing Design Factory variables?',
    answer: `
            <ol>
              <li><strong>Create Local Variables:</strong> Start by creating the local variables you need in your Figma design. You can do this by defining new tokens under your property, area, or product tokens using the “Variables” section on the right panel of Figma.</li>
              <li><strong>Link to Design Factory Tokens:</strong> Once you have created your local variables, you can link them to the existing Design Factory design tokens. This ensures that your local variables are in sync with the Design Factory, providing a seamless integration. By doing that you should first add the tokens library to your file and link the one needed to your Figma variables.</li>
              <li><strong>Use a plugin (Design Token Manager)</strong> to extract the new variables into a json file to give it to the development team.</li>
            </ol>
    `
  },
  {
    question:
      "I would like to access the design tokens table within Figma, but since I'm not an editor, I'm unable to do so.",
    answer: `
            When having a Figma seat, you should also have a dev mode seat.</br>
            So to see the variables, you’ll need to open the right Figma file (Design Factory - Tokens) and go in the Figma dev mode.</br>
            On the right panel you have a section called “Variables” with an expandable button. Click on it to access to every single variable available in our Design System.
  `
  }
];

export const FAQ_DEV = [
  {
    question: 'What should I do when I have a design ready for development including Design Tokens?',
    answer: `When developing keep in mind that the design tokens used in figma are mapped to CSS variables in the code exported by DF.
    </br>It is possible to go to <a href="foundations/design-tokens/all-tokens">All tokens</a> search for the token you need and copy the CSS var by clicking on the <i>clipboard icon</i>.`
  }
];
