import React from 'react'
import type {Metadata} from 'next';
import "./globals.css";

export const metadata: Metadata = {
  title: "Klare",
  description:"financial clarity for every Kenyan",
  icons: {
      icon:"/maliiq-icon.png"
  },
};

export default function RootLayout( {
    children,
}:{
    children : React.ReactNode;
}){
    return(
    <html  lang="en">
    <body>
    {children}
    </body>
</html>
    );
}



