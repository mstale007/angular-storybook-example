# Jules Project: Angular Storybook

Example on how to use Angular & Storybook together when developing UI Components and how Jules can be useful here
## Prompt used for Jules
> Prompt Generated with Gemini 2.5. Pro
```javascript
Objective:

Enhance the Storybook documentation for existing UI components by adding new stories that cover a variety of states, edge cases, and conditions. This will improve component visualization, testing, and documentation.

Context:

This is an Angular and Storybook project. The development conventions and project structure are defined in AGENTS.md. Key points are:

UI components are located in components.
Each component has a stories subdirectory containing a *.stories.ts file.
Component states are controlled via @Input() properties.
New stories should represent all important states of a component.
Tasks:

Identify Target Components: Scan the components directory to find existing UI components (e.g., button, card, input-field).
Analyze Component APIs: For each identified component, inspect its .component.ts file to understand its public API, specifically its @Input() properties. Note their names, types, and default values.
Review Existing Stories: Examine the current stories in the components *.stories.ts file to understand the existing coverage.
Generate New Stories: For each component, add new exported story functions to its *.stories.ts file to cover the following conditions where applicable:
Disabled State: A story for when the component is disabled (e.g., a disabled button or input).
Content Edge Cases: Stories with long text, empty strings, or special characters for inputs like labels, titles, or descriptions to test text wrapping and overflow.
Input Combinations: Stories that demonstrate different combinations of @Input() properties working together (e.g., a primary and large button).
Alternate States: Stories for secondary, tertiary, or error states if the component supports them.
Missing Optional Inputs: A story where optional @Input() properties are not provided to ensure the component handles default values correctly.
Example:

If a Button component has @Input() primary: boolean and @Input() label: string, you might add a new story like this to button.stories.ts:

// ...existing code...
export const Secondary = Template.bind({});
Secondary.args = {
primary: false,
label: 'Button',
};

// New story for a long label
export const LongLabel = Template.bind({});
LongLabel.args = {
label: 'This is a button with a very long label to test text wrapping',
};
// ...existing code...
Deliverables:

New or Modified *.stories.ts files containing the new stories for the components you have enhanced. Ensure the new code follows the existing style and conventions of the file.

```
## Story example that Jules Added
![Checking Text wrapping](image-1.png)
!![Secondary Links](image-2.png)

## Environment

Angular 10.1.2  
Storybook 6.0.21  
Typescript 4.0.2  

## Installation

```
npm install
```

## Runing Storybook

```
npm run storybook
```

## Storybook Build

```
npm run build-storybook
```
