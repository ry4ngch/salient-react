import React from "react";
import classNames from "classnames";

const BREAKPOINTS = ["sm", "md", "lg", "xl"];

const toGap = (gap) => (typeof gap === "number" ? `${gap}px` : gap);

const responsiveClasses = (prefix, value) => {
  if (value == null) return [];

  if (typeof value === "number" || typeof value === "string") {
    return [`${prefix}-${value}`];
  }

  const classes = [];
  if (value.base != null) classes.push(`${prefix}-${value.base}`);
  BREAKPOINTS.forEach((bp) => {
    if (value[bp] != null) classes.push(`${prefix}-${bp}-${value[bp]}`);
  });
  return classes;
};

const Grid = ({
  children,
  className,
  container = false,
  gap,
  style,
  ...rest
}) => {
  const gridStyle =
    gap != null ? { ...style, "--grid-gap": toGap(gap) } : style;

  return (
    <div
      {...rest}
      style={gridStyle}
      className={classNames("grid", { "grid-container": container }, className)}
    >
      {children}
    </div>
  );
};

const GridRow = ({
  children,
  className,
  gap,
  cols,
  justify,
  align,
  style,
  ...rest
}) => {
  const rowStyle = gap != null ? { ...style, "--grid-gap": toGap(gap) } : style;

  return (
    <div
      {...rest}
      style={rowStyle}
      className={classNames(
        "grid-row",
        responsiveClasses("grid-cols", cols),
        {
          [`grid-justify-${justify}`]: justify,
          [`grid-align-${align}`]: align,
        },
        className,
      )}
    >
      {children}
    </div>
  );
};

const GridItem = ({
  children,
  className,
  span,
  offset,
  order,
  alignSelf,
  ...rest
}) => {
  return (
    <div
      {...rest}
      className={classNames(
        "item",
        responsiveClasses("item", span),
        responsiveClasses("offset", offset),
        responsiveClasses("order", order),
        { [`grid-self-${alignSelf}`]: alignSelf },
        className,
      )}
    >
      {children}
    </div>
  );
};

export { GridRow, GridItem };
export default Grid;
