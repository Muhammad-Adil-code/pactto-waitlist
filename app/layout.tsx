import Script from 'next/script';
import '../css/c99f138ef09b27528f0ecec0881ad268.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Invite your team and make things together like never before - Pactto',
    description: 'Pactto is the new creative studio for remote teams using AI. Simply invite your team and make things together like never before.',
    robots: 'index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
    openGraph: {
        locale: 'en_US',
        type: 'website',
        title: 'Invite your team and make things together like never before - Pactto',
        description: 'Pactto is the new creative studio for remote teams using AI. Simply invite your team and make things together like never before.',
        url: 'https://pactto.com/',
        siteName: 'Pactto',
        images: [
            {
                url: '/images/Cameras-1024x580.png',
                width: 800,
                height: 453,
                alt: 'Invite your team and make things together like never before',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Invite your team and make things together like never before - Pactto',
        description: 'Pactto is the new creative studio for remote teams using AI. Simply invite your team and make things together like never before.',
        images: ['/images/Cameras-1024x580.png'],
    },
    icons: {
        icon: [
            { url: '/images/pactto-circular-icon.svg', sizes: '32x32' },
            { url: '/images/pactto-circular-icon.svg', sizes: '192x192' },
        ],
        apple: '/images/pactto-circular-icon.svg',
    },
    other: {
        'theme-color': '#0E1011',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en-US">
            <head>
                {/* Google Analytics */}
                <Script
                    src="https://www.googletagmanager.com/gtag/js?id=G-HSMSXNSE12"
                    strategy="beforeInteractive"
                />
                <Script id="google-analytics" strategy="beforeInteractive">
                    {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag("set","linker",{"domains":["pactto.com"]});
            gtag("js", new Date());
            gtag("set", "developer_id.dZTNiMT", true);
            gtag("config", "G-HSMSXNSE12");
          `}
                </Script>

                {/* Google Tag Manager */}
                <Script id="gtm-1" strategy="beforeInteractive">
                    {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5FKQQTX6');
          `}
                </Script>
                <Script id="gtm-2" strategy="beforeInteractive">
                    {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5RZHX97B');
          `}
                </Script>

                {/* Picturefill for older browsers */}
                <Script id="picturefill" strategy="lazyOnload">
                    {`
            document.createElement("picture");
            if(!window.HTMLPictureElement && document.addEventListener) {
              window.addEventListener("DOMContentLoaded", function() {
                var s = document.createElement("script");
                s.src = "/js/picturefill.min.js";
                document.body.appendChild(s);
              });
            }
          `}
                </Script>
            </head>
            <body className="home page-template-default page page-id-2717 wp-custom-logo wp-embed-responsive eio-default theme-default elementor-default elementor-template-full-width elementor-kit-6 elementor-page elementor-page-2717">
                {/* GTM noscript fallbacks */}
                <noscript>
                    <iframe
                        src="https://www.googletagmanager.com/ns.html?id=GTM-5FKQQTX6"
                        height="0"
                        width="0"
                        style={{ display: 'none', visibility: 'hidden' }}
                    />
                </noscript>
                <noscript>
                    <iframe
                        src="https://www.googletagmanager.com/ns.html?id=GTM-5RZHX97B"
                        height="0"
                        width="0"
                        style={{ display: 'none', visibility: 'hidden' }}
                    />
                </noscript>

                {children}

                {/* External JS Libraries - Removed Elementor bundle as it requires WordPress */}
                <Script src="/js/instant_click.min.js" strategy="lazyOnload" />
            </body>
        </html>
    );
}
