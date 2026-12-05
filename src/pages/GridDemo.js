import React from "react";
import { Grid, GridRow, GridItem } from "@ry4ngch/salient-react";
import { Table, TableRow } from "@ry4ngch/salient-react";
import CodeBlock from "../components/Docs/CodeBlock";

const GridDemo = () => {
  return (
    <React.Fragment>
      <h2>Grid</h2>
      <p>
        The Grid component is a Bootstrap-like 12-column responsive layout
        system. Use <code>Grid</code> as the container, <code>GridRow</code> for
        each horizontal row and <code>GridItem</code> for every cell inside a
        row.
      </p>
      <h3>Import</h3>
      <CodeBlock
        code={`import { Grid, GridRow, GridItem } from '@ry4ngch/salient-react';`}
      />
      <h3>Basic Usage</h3>
      <CodeBlock
        code={`<Grid className="my-grid">
    <GridRow>
        <GridItem>Row 1 - Item 1</GridItem>
        <GridItem>Row 1 - Item 2</GridItem>
        <GridItem>Row 1 - Item 3</GridItem>
    </GridRow>
</Grid>`}
      />
      <Grid className="grid-demo mt-2">
        <GridRow>
          <GridItem>Row 1 - Item 1</GridItem>
          <GridItem>Row 1 - Item 2</GridItem>
          <GridItem>Row 1 - Item 3</GridItem>
        </GridRow>
        <GridRow>
          <GridItem>Row 2 - Item 1</GridItem>
          <GridItem>Row 2 - Item 2</GridItem>
          <GridItem>Row 2 - Item 3</GridItem>
          <GridItem>Row 2 - Item 4</GridItem>
        </GridRow>
      </Grid>

      <h3>Responsive Spans</h3>
      <p>
        <code>span</code>, <code>offset</code>, <code>order</code> and{" "}
        <code>cols</code> accept a number or an object with <code>base</code>,{" "}
        <code>sm</code>, <code>md</code>, <code>lg</code>, <code>xl</code>.
        Resize the window to see the layout change.
      </p>
      <CodeBlock
        code={`<GridRow>
    <GridItem span={{ base: 12, md: 8 }}>Main (8/12 on md+)</GridItem>
    <GridItem span={{ base: 12, md: 4 }}>Aside (4/12 on md+)</GridItem>
</GridRow>`}
      />
      <Grid className="grid-demo mt-2">
        <GridRow>
          <GridItem span={{ base: 12, md: 8 }}>Main (8/12 on md+)</GridItem>
          <GridItem span={{ base: 12, md: 4 }}>Aside (4/12 on md+)</GridItem>
        </GridRow>
        <GridRow>
          <GridItem span={{ base: 12, sm: 6, lg: 3 }}>
            1/4 on lg, 1/2 on sm
          </GridItem>
          <GridItem span={{ base: 12, sm: 6, lg: 3 }}>
            1/4 on lg, 1/2 on sm
          </GridItem>
          <GridItem span={{ base: 12, sm: 6, lg: 3 }}>
            1/4 on lg, 1/2 on sm
          </GridItem>
          <GridItem span={{ base: 12, sm: 6, lg: 3 }}>
            1/4 on lg, 1/2 on sm
          </GridItem>
        </GridRow>
      </Grid>

      <h3>Equal Columns & Alignment</h3>
      <p>
        Use <code>cols</code> on <code>GridRow</code> for equal-width columns,
        and <code>justify</code> / <code>align</code> for flex alignment.
      </p>
      <CodeBlock
        code={`<GridRow cols={{ base: 1, sm: 2, md: 3 }} justify="between" align="center" gap={16}>
    <GridItem>One</GridItem>
    <GridItem>Two</GridItem>
    <GridItem>Three</GridItem>
</GridRow>`}
      />
      <Grid className="grid-demo mt-2">
        <GridRow
          cols={{ base: 1, sm: 2, md: 3 }}
          justify="between"
          align="center"
          gap={16}
        >
          <GridItem>One</GridItem>
          <GridItem>Two</GridItem>
          <GridItem>Three</GridItem>
        </GridRow>
      </Grid>

      <h3>Offset & Order</h3>
      <CodeBlock
        code={`<GridRow>
    <GridItem span={{ base: 12, md: 4 }} offset={{ md: 4 }}>
    Centered 4/12 on md+
</GridItem>
</GridRow>
<GridRow>
    <GridItem span={{ base: 12, md: 4 }} order={{ base: 2, md: 2 }}>Shown second</GridItem>
    <GridItem span={{ base: 12, md: 4 }} order={{ base: 1, md: 1 }}>Shown first</GridItem>
</GridRow>`}
      />
      <Grid className="grid-demo mt-2">
        <GridRow>
          <GridItem span={{ base: 12, md: 4 }} offset={{ md: 4 }}>
            Centered 4/12 on md+
          </GridItem>
        </GridRow>
        <GridRow>
          <GridItem span={{ base: 12, md: 4 }} order={{ base: 2, md: 2 }}>
            Shown second
          </GridItem>
          <GridItem span={{ base: 12, md: 4 }} order={{ base: 1, md: 1 }}>
            Shown first
          </GridItem>
        </GridRow>
      </Grid>

      <h3>Container & Gap</h3>
      <p>
        Set <code>container</code> to cap the grid width at breakpoints, and{" "}
        <code>gap</code> to control spacing.
      </p>
      <CodeBlock
        code={`<Grid container gap={12} className="my-grid">
    <GridRow cols={{ base: 1, md: 3 }}>
        <GridItem>One</GridItem>
        <GridItem>Two</GridItem>
        <GridItem>Three</GridItem>
    </GridRow>
</Grid>`}
      />
      <Grid container gap={12} className="grid-demo mt-2">
        <GridRow cols={{ base: 1, md: 3 }}>
          <GridItem>One</GridItem>
          <GridItem>Two</GridItem>
          <GridItem>Three</GridItem>
        </GridRow>
      </Grid>

      <h3>Key Props</h3>
      <Table columns={["Prop", "Description"]}>
        <TableRow>
          <td data-field="Prop">
            <code>Grid</code>
          </td>
          <td data-field="Description">
            Container. <code>container</code> caps its max-width at{" "}
            <code>sm</code>/<code>md</code>/<code>lg</code>/<code>xl</code>;{" "}
            <code>gap</code> sets row/column spacing (number = px).
          </td>
        </TableRow>
        <TableRow>
          <td data-field="Prop">
            <code>GridRow</code>
          </td>
          <td data-field="Description">
            <code>cols</code> sets equal columns per row; <code>justify</code> (
            <code>start</code>, <code>center</code>, <code>end</code>,{" "}
            <code>between</code>, <code>around</code>, <code>evenly</code>) and{" "}
            <code>align</code> (<code>start</code>, <code>center</code>,{" "}
            <code>end</code>, <code>stretch</code>, <code>baseline</code>)
            control flex alignment. Also accepts <code>gap</code>.
          </td>
        </TableRow>
        <TableRow>
          <td data-field="Prop">
            <code>span</code>
          </td>
          <td data-field="Description">
            Column width from <code>1</code>–<code>12</code> or{" "}
            <code>"auto"</code>. Accepts a number or{" "}
            <code>{`{ base, sm, md, lg, xl }`}</code>.
          </td>
        </TableRow>
        <TableRow>
          <td data-field="Prop">
            <code>offset</code> / <code>order</code>
          </td>
          <td data-field="Description">
            <code>offset</code> adds left spacing (0–12); <code>order</code>{" "}
            changes visual order (0–12). Both accept responsive objects.
          </td>
        </TableRow>
        <TableRow>
          <td data-field="Prop">
            <code>alignSelf</code>
          </td>
          <td data-field="Description">
            Per-item alignment: <code>auto</code>, <code>start</code>,{" "}
            <code>center</code>, <code>end</code>, <code>stretch</code>,{" "}
            <code>baseline</code>.
          </td>
        </TableRow>
        <TableRow>
          <td data-field="Prop">
            <code>className</code>
          </td>
          <td data-field="Description">
            All three accept <code>className</code> and spread extra props onto
            their wrapper <code>div</code>.
          </td>
        </TableRow>
      </Table>
    </React.Fragment>
  );
};

export default GridDemo;
