import React from "react";

export const Checkbox = React.forwardRef(({ indeterminate, ...rest }, ref) => {
    console.log('indeterminate:', indeterminate, 'rest:', rest, 'ref:', ref)
  const defaultRef = React.useRef();

  const resolvedRef = ref || defaultRef;

  React.useEffect(() => {
    resolvedRef.current.indeterminate = indeterminate;
  }, [resolvedRef, indeterminate]);

  return <input type="checkbox" ref={resolvedRef} {...rest} />;
});
