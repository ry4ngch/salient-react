import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import Grid, { GridRow, GridItem } from "./Grid";

describe("Grid component", () => {
  test("renders container and gap variables", () => {
    const { container } = render(
      <Grid container gap={16} data-testid="grid">
        <GridRow>
          <GridItem>One</GridItem>
        </GridRow>
      </Grid>,
    );

    const grid = screen.getByTestId("grid");
    expect(grid).toHaveClass("grid", "grid-container");
    expect(grid.style.getPropertyValue("--grid-gap")).toBe("16px");
    expect(container.querySelector(".grid-row")).toBeInTheDocument();
  });

  test("applies responsive span, offset, order and alignSelf", () => {
    render(
      <Grid>
        <GridRow>
          <GridItem
            data-testid="item"
            span={{ base: 12, md: 6, lg: 4 }}
            offset={{ md: 1 }}
            order={{ md: 2 }}
            alignSelf="end"
          >
            One
          </GridItem>
        </GridRow>
      </Grid>,
    );

    const item = screen.getByTestId("item");
    expect(item).toHaveClass(
      "item",
      "item-12",
      "item-md-6",
      "item-lg-4",
      "offset-md-1",
      "order-md-2",
      "grid-self-end",
    );
  });

  test("supports auto span and row cols/alignment", () => {
    render(
      <Grid>
        <GridRow
          data-testid="row"
          cols={{ base: 1, md: 3 }}
          justify="between"
          align="center"
          gap="10px"
        >
          <GridItem data-testid="item" span="auto">
            One
          </GridItem>
        </GridRow>
      </Grid>,
    );

    const row = screen.getByTestId("row");
    expect(row).toHaveClass(
      "grid-row",
      "grid-cols-1",
      "grid-cols-md-3",
      "grid-justify-between",
      "grid-align-center",
    );
    expect(row.style.getPropertyValue("--grid-gap")).toBe("10px");
    expect(screen.getByTestId("item")).toHaveClass("item", "item-auto");
  });

  test("leaves plain items unstyled for equal flex layout", () => {
    render(
      <Grid>
        <GridRow>
          <GridItem data-testid="item">One</GridItem>
        </GridRow>
      </Grid>,
    );

    expect(screen.getByTestId("item").className).toBe("item");
  });
});
