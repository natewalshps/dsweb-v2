import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUINativeSelect } from "./BCMUINativeSelect";

const meta: Meta<typeof BCMUINativeSelect> = {
  tags: ["autodocs"],
  title: "Material UI/NativeSelect",
  component: BCMUINativeSelect,
};

export default meta;
type Story = StoryObj<typeof BCMUINativeSelect>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-select/#native-select">found here.</a>
 */
export const Playground: Story = {
  args: {
    defaultValue: 30,
    inputProps: {
      name: "age",
      id: "uncontrolled-native",
    },
    children: [
      <option key={10} value={10}>
        Ten
      </option>,
      <option key={20} value={20}>
        Twenty
      </option>,
      <option key={30} value={30}>
        Thirty
      </option>,
    ],
  },
};
