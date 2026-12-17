/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   PROVIDER: ExampleProvider

   [Describe the provider responsibility.]

   PUBLIC:
   - ExampleProvider(props: ExampleProviderProps): JSX.Element — [Describe the provided contract.]
   - ExampleContext — [Describe context value.]

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { createContext, useState } from "react";
import type { JSX, ReactNode } from "react";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** [Describe the context contract.] */
interface ExampleContextValue {

   /** [Describe the shared value.] */
   enabled: boolean;

}

/** [Describe the provider input.] */
interface ExampleProviderProps {

   /** Descendant content. */
   children: ReactNode;

}


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Context value; undefined indicates an absent provider. */
const ExampleContext = createContext<ExampleContextValue | undefined>(undefined);


/**
 * [Describe the provider.]
 * @param props - Descendant content.
 * @returns The context provider.
 */
const ExampleProvider = ({ children }: ExampleProviderProps): JSX.Element => {

   const [enabled] = useState(false);

   return (

      <ExampleContext.Provider value={{ enabled }}>

         {children}

      </ExampleContext.Provider>

   );

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { ExampleContext };
export default ExampleProvider;
