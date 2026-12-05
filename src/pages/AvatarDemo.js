import React from "react";
import { Avatar, AvatarBadge, AvatarStack } from "@ry4ngch/salient-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card, CardContent } from "@ry4ngch/salient-react";
import { Grid, GridRow, GridItem } from "@ry4ngch/salient-react";
import CodeBlock from "../components/Docs/CodeBlock";
import { Table, TableRow } from "@ry4ngch/salient-react";

export default function AvatarDemo() {
  return (
    <React.Fragment>
      <h2>Avatar</h2>
      <p>
        The Avatar component displays an image, a FontAwesome icon, or text,
        with configurable size, shape, decorative border and a catch-light
        highlight. Use <code>AvatarBadge</code> for a corner marker and{" "}
        <code>AvatarStack</code> to overlap avatars.
      </p>

      <h3>Import</h3>
      <CodeBlock
        code={`import { Avatar, AvatarBadge, AvatarStack } from '@ry4ngch/salient-react';`}
      />

      <h3>Basic Usage</h3>
      <CodeBlock
        code={`<Avatar src="/photo.jpg" alt="User portrait" size="100px" shape="circle" />`}
      />
      <CodeBlock
        code={`<Avatar size="80px" borderGap="10px" hasBorder={true}>
    <FontAwesomeIcon icon={['fas', 'user']} size="sm" />
</Avatar>`}
      />

      <h3>Badge & Stack</h3>
      <CodeBlock
        code={`<Avatar size="48px">
  AB
  <AvatarBadge><i className="icon icon-bookmark" /></AvatarBadge>
</Avatar>

<AvatarStack>
  <Avatar size="40px">SL</Avatar>
  <Avatar size="40px">SL</Avatar>
</AvatarStack>`}
      />

      <h3>Key Props</h3>
      <Table columns={["Prop", "Description"]}>
        <TableRow>
          <td data-field="Prop">
            <code>src</code> / <code>alt</code>
          </td>
          <td data-field="Description">
            Image source and alt text; <code>size</code> sets the rendered size
            (e.g. <code>'100px'</code>).
          </td>
        </TableRow>
        <TableRow>
          <td data-field="Prop">
            <code>shape</code>
          </td>
          <td data-field="Description">
            <code>'circle'</code> (default) or <code>'rect'</code>.
          </td>
        </TableRow>
        <TableRow>
          <td data-field="Prop">
            <code>hasBorder</code>
          </td>
          <td data-field="Description">
            Renders a decorative border; <code>borderGap</code> and{" "}
            <code>borderRotation</code> fine-tune its offset and angle.
          </td>
        </TableRow>
        <TableRow>
          <td data-field="Prop">
            <code>hasCatchLight</code>
          </td>
          <td data-field="Description">
            Adds a catch-light highlight overlay to the avatar.
          </td>
        </TableRow>
        <TableRow>
          <td data-field="Prop">
            <code>children</code>
          </td>
          <td data-field="Description">
            Custom content (e.g. a FontAwesome icon) overrides the{" "}
            <code>img</code> element.
          </td>
        </TableRow>
        <TableRow>
          <td data-field="Prop">
            <code>style</code> / <code>className</code>
          </td>
          <td data-field="Description">
            Both are passed through to the wrapper div.
          </td>
        </TableRow>
        <TableRow>
          <td data-field="Prop">
            <code>AvatarBadge</code>
          </td>
          <td data-field="Description">
            Small circular marker rendered at the avatar's top-right corner;
            accepts any children (icon, text).
          </td>
        </TableRow>
        <TableRow>
          <td data-field="Prop">
            <code>AvatarStack</code>
          </td>
          <td data-field="Description">
            Overlaps child avatars horizontally; each avatar scales up on hover.
          </td>
        </TableRow>
      </Table>

      <Card className="card-border mt-2">
        <CardContent>
          Avatar component is used to display an image or a font awesome icon.
          It can be customized with different sizes and shapes.
          <Grid style={{ marginTop: "10px" }}>
            <GridRow>
              <GridItem>
                <Avatar
                  src="https://placehold.co/100x100"
                  size="100px"
                  borderGap="10px"
                  shape="rect"
                />
                <span style={{ marginLeft: "5px" }}>Rectangular Avatar</span>
              </GridItem>
              <GridItem>
                <Avatar
                  src="https://placehold.co/100x100"
                  size="100px"
                  borderGap="20px"
                  borderRotation="30deg"
                  hasBorder={true}
                  hasCatchLight
                />
                <span style={{ marginLeft: "5px" }}>
                  Circular Avatar with Border and Catchlight
                </span>
              </GridItem>
              <GridItem>
                <Avatar
                  src="https://placehold.co/100x100"
                  size="100px"
                  borderGap="20px"
                  shape="rect"
                  hasBorder={true}
                />
                <span style={{ marginLeft: "5px" }}>
                  Rectangular Avatar with Border
                </span>
              </GridItem>
            </GridRow>
            <GridRow>
              <GridItem>
                <Avatar size="80px" borderGap="10px" hasBorder={true}>
                  <FontAwesomeIcon icon={["fas", "user"]} size="sm" />
                </Avatar>
                <span style={{ marginLeft: "5px" }}>Icon Avatar</span>
              </GridItem>
              <GridItem>
                <Avatar size="80px">
                  SL
                  <AvatarBadge>
                    <i className="icon icon-bookmark" />
                  </AvatarBadge>
                </Avatar>
                <span style={{ marginLeft: "5px" }}>
                  Text Avatar With Badge
                </span>
              </GridItem>
              <GridItem>
                <AvatarStack>
                  <Avatar size="40px">SL</Avatar>
                  <Avatar size="40px">SL</Avatar>
                </AvatarStack>

                <span style={{ marginLeft: "5px" }}>Stack Avatars</span>
              </GridItem>
            </GridRow>
          </Grid>
        </CardContent>
      </Card>
    </React.Fragment>
  );
}
