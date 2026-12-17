/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   COMPONENT: HomeCounter

   Provides local interactive state.

   PUBLIC

   HomeCounter(): ReactElement — Renders a counter.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


"use client";

// ########## EXTERNAL
import { useState } from "react";


// ########## TYPES
import type { ReactElement } from "react";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Renders a local interactive counter.
 * @returns Counter control.
 */
const HomeCounter = (): ReactElement => {

   const [count, setCount] = useState(0);

   return <button type="button" onClick={() => setCount((value) => value + 1)}>Count: {count}</button>;

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { HomeCounter };
