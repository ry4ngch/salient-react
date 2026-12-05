import React, { useRef, useEffect } from "react";
import classNames from "classnames";

const Drawer = ({
  showDrawer = false,
  title,
  onCloseDrawer,
  onDrawerBlur,
  position = "left",
  hasBackdrop = true,
  className,
  children,
  ...rest
}) => {
  const divRef = useRef(null);

  const drawerClasses = classNames(
    "drawer",
    {
      "drawer-active": showDrawer,
      "drawer-backdrop": showDrawer && hasBackdrop,
    },
    className,
  );

  useEffect(() => {
    divRef.current?.focus({ preventScroll: true });
  }, [showDrawer]);

  const handleBlur = () => {
    if (!document.hasFocus()) {
      return;
    }
    onDrawerBlur();
  };

  return (
    <React.Fragment>
      {showDrawer && (
        <div {...rest} className={drawerClasses}>
          <div
            className={`drawer-content drawer-${position}`}
            tabIndex={-1}
            onBlur={handleBlur}
            ref={divRef}
          >
            <div className="drawer-header">
              {title && <h3>{title}</h3>}
              <a className="drawer-close" onClick={onCloseDrawer}></a>
            </div>

            <div>{children}</div>
          </div>
        </div>
      )}
    </React.Fragment>
  );
};

export default Drawer;
