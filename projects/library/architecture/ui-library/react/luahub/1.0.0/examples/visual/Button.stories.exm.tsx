/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   STORIES: ButtonStories

   Defines optional Storybook CSF scenarios in an independently configured visual consumer.

   PUBLIC:

   - meta — Storybook component metadata.
   - Primary, Disabled, Secondary, Dark — Public visual scenarios.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "example-react-ui";


// ########## RESOURCES
import "example-react-ui/styles.css";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const meta = {

   title: "Controls/Button",
   component: Button,
   args: { children: "Save" }

} satisfies Meta<typeof Button>;

/** Story shape inferred from this component metadata. */
type Story = StoryObj<typeof meta>;

/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export default meta;

export const Primary: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Secondary: Story = { args: { variant: "secondary" } };
export const Dark: Story = {

   decorators: [(StoryComponent) => (

      <div data-example-theme="dark" style={{ background: "#222222", padding: "1rem" }}>

         <StoryComponent/>

      </div>

   )]

};
