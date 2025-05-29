// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";
// import Script from "next/script";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata = {
//   title: "Cappy Automations",
//   description: "Automate Your Business",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <head>
//         {/* Link to your favicon */}
//         <link rel="icon" href="/images/aaa-logo.jpg" type="image/png" />
//         {/* Facebook Pixel Code */}
//       </head>
//       <body
//         className={`${geistSans.variable} ${geistMono.variable} antialiased`}
//       >
//         <main>{children}</main>
//         {/* Add Meta Pixel Script */}
//         <Script id="facebook-pixel" strategy="afterInteractive">
//           {`
//               !function(f,b,e,v,n,t,s)
//               {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
//               n.callMethod.apply(n,arguments):n.queue.push(arguments)};
//               if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
//               n.queue=[];t=b.createElement(e);t.async=!0;
//               t.src=v;s=b.getElementsByTagName(e)[0];
//               s.parentNode.insertBefore(t,s)}(window, document,'script',
//               'https://connect.facebook.net/en_US/fbevents.js');
//               fbq('init', '618852120507096');
//               fbq('init', '991458962828503');
//               fbq('track', 'PageView');
//           `}
//         </Script>
//         <noscript>
//           <img
//             height="1"
//             width="1"
//             style={{ display: "none" }}
//             src="https://www.facebook.com/tr?id=618852120507096&ev=PageView&noscript=1"
//           />
//         </noscript>
//         <noscript>
//           {/* Noscript for Second Pixel */}
//           <img
//             height="1"
//             width="1"
//             style={{ display: "none" }}
//             src="https://www.facebook.com/tr?id=991458962828503&ev=PageView&noscript=1"
//           />
//         </noscript>
//       </body>
//     </html>
//   );
// }

// WIDGET

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Zez Consulting",
  description: "Growing Australian Migration Law Firms",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Link to your favicon */}
        <link rel="icon" href="/images/aaa-logo.jpg" type="image/png" />
        {/* n8n Chatbot CSS */}
  <link
    href="https://cdn.jsdelivr.net/npm/@n8n/chat/dist/style.css"
    rel="stylesheet"
  />
      </head>
     <body
  className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#050a30] text-white`}
>

        <main>{children}</main>

        {/* Facebook Pixel Code */}
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '618852120507096'); 
              fbq('init', '991458962828503');
              fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=618852120507096&ev=PageView&noscript=1"
          />
        </noscript>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=991458962828503&ev=PageView&noscript=1"
          />
        </noscript>
        
{/* Chat n8n Widget Code
        <Script id="n8n-chat" type="module" strategy="afterInteractive">
  {`
    import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js';

    createChat({
      webhookUrl: 'https://shaunmenezes.app.n8n.cloud/webhook/4567bedc-c233-40ad-b1c0-e6c024a3e905/chat'
    });
  `}
</Script> */}


        {/* Chat Agentive Widget Code */}
        {/* <Script id="chat-widget" strategy="afterInteractive">
          {`
            (function(d, t) {
              var v = d.createElement(t), s = d.getElementsByTagName(t)[0];
              v.onload = function() {
                if (!document.getElementById('root')) {
                  var root = d.createElement('div');
                  root.id = 'root';
                  d.body.appendChild(root);
                }
                if (window.myChatWidget && typeof window.myChatWidget.load === 'function') {
                  window.myChatWidget.load({
                    id: '56401fce-a185-4572-a6aa-a2b5fce9dacf',
                  });
                }
              };
              v.src = "https://agentivehub.com/production.bundle.min.js";
              v.type = "text/javascript";
              s.parentNode.insertBefore(v, s);
            })(document, 'script');
          `}
        </Script> */}
      </body>
    </html>
  );
}
