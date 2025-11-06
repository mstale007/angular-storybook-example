import { CommonModule } from '@angular/common';
import { moduleMetadata } from '@storybook/angular';
import { Story } from '@storybook/angular/types-6-0';
import { LinkComponent } from '../link.component';

export default {
  title: 'Components/Link',
  component: LinkComponent,
  decorators: [
    moduleMetadata({
      declarations: [LinkComponent],
      imports: [CommonModule],
    }),
  ],
};

const Template: Story<LinkComponent> = (args: LinkComponent) => ({
  props: args,
  template: `
    <app-link
      [color]="color"
      [href]="href"
      [target]="target"
    >
      {{ content }}
    </app-link>
  `,
});

export const Primary = Template.bind({});
Primary.args = {
  color: 'primary',
  content: 'Primary Link',
  href: 'https://storybook.js.org/',
  target: '_blank',
};

export const Secondary = Template.bind({});
Secondary.args = {
  color: 'secondary',
  content: 'Secondary Link',
  href: 'https://storybook.js.org/',
  target: '_blank',
};

export const LongLabel = Template.bind({});
LongLabel.args = {
  ...Primary.args,
  content: 'This is a link with a very long label to test text wrapping',
};

export const TargetSelf = Template.bind({});
TargetSelf.args = {
  ...Primary.args,
  content: 'This link opens in the same tab',
  target: '_self',
};

export const MissingTarget = Template.bind({});
MissingTarget.args = {
  ...Primary.args,
  content: 'This link has no target, so it uses the default',
  target: undefined,
};
