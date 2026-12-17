/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   LAYOUT: RootLayout

   Defines the document shell and global stylesheet.

   PUBLIC

   RootLayout(props: RootLayoutProps): ReactElement — Renders the document shell.
   metadata: Metadata — Defines shared document metadata.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## TYPES
import type { Metadata } from "next";
import type { ReactElement, ReactNode } from "react";


// ########## STYLES
import "@/assets/styles/_style.css";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Input contract for the root layout. */
interface RootLayoutProps {

   /** Nested route presentation. */
   children: ReactNode;

}


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Shared metadata. */
const metadata: Metadata = {

   title: "Example Website",
   description: "An illustrative Next.js website."

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Renders the root document shell.
 * @param props - Nested route presentation.
 * @returns Document shell.
 */
const RootLayout = ({ children }: RootLayoutProps): ReactElement => {

   return (

      <html lang="en">

         <body>{children}</body>

      </html>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { metadata };
export default RootLayout;
