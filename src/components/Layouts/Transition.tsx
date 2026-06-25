import React, { useRef } from "react";
import {
  Transition as ReactTransition,
  TransitionGroup,
} from "react-transition-group";

const TIMEOUT = 200;

const getTransitionStyles: Record<string, React.CSSProperties> = {
  entering: {
    position: `absolute`,
    top: 0,
    left: 0,
    width: "100%",
    opacity: 0,
    transform: `translateY(50px)`,
  },
  entered: {
    transition: `opacity ${TIMEOUT}ms ease-in-out, transform ${TIMEOUT}ms ease-in-out`,
    opacity: 1,
    transform: `translateY(0px)`,
    animation: "blink .3s linear 2",
  },
  exiting: {
    transition: `opacity ${TIMEOUT}ms ease-in-out, transform ${TIMEOUT}ms ease-in-out`,
    opacity: 0,
    transform: `translateY(-50px)`,
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
  },
  exited: {},
  unmounted: {},
};

function Transition({ children, location }: { children: React.ReactNode; location: string }) {
  const nodeRef = useRef(null);
  const excludedPaths = ["san-pham"];
  const isOnExludedPaths = excludedPaths.some((path) =>
    location.includes(path)
  );

  return (
    <TransitionGroup style={{ position: "relative" }}>
      <ReactTransition
        key={location}
        nodeRef={nodeRef}
        timeout={{
          enter: TIMEOUT,
          exit: TIMEOUT,
        }}
        onEntered={() => window.scrollTo(0, 0)}
      >
        {(status: any) => (
          <div
            ref={nodeRef}
            style={isOnExludedPaths ? {} : { ...getTransitionStyles[status] }}
          >
            {children}
          </div>
        )}
      </ReactTransition>
    </TransitionGroup>
  );
}
export default Transition;
