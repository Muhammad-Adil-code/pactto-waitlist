'use client';

import { useEffect } from 'react';

export default function Home() {
    useEffect(() => {
        // Lazy load observer for Elementor backgrounds
        const lazyloadRunObserver = () => {
            const lazyloadBackgrounds = document.querySelectorAll(`.e-con.e-parent:not(.e-lazyloaded)`);
            const lazyloadBackgroundObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            let lazyloadBackground = entry.target;
                            if (lazyloadBackground) {
                                lazyloadBackground.classList.add('e-lazyloaded');
                            }
                            lazyloadBackgroundObserver.unobserve(entry.target);
                        }
                    });
                },
                { rootMargin: '200px 0px 200px 0px' }
            );
            lazyloadBackgrounds.forEach((lazyloadBackground) => {
                lazyloadBackgroundObserver.observe(lazyloadBackground);
            });
        };

        const events = ['DOMContentLoaded', 'elementor/lazyload/observe'];
        events.forEach((event) => {
            document.addEventListener(event, lazyloadRunObserver);
        });

        // Run immediately if DOM is already loaded
        if (document.readyState === 'complete' || document.readyState === 'interactive') {
            lazyloadRunObserver();
        }

        // Form submission handler
        const handleFormSubmit = () => {
            const form = document.querySelector('form.jet-form-builder');
            if (!form) return;

            const submitButton = form.querySelector('button[type="submit"]') as HTMLButtonElement;
            const emailInput = form.querySelector('input[type="email"]') as HTMLInputElement;

            const observer = new MutationObserver(() => {
                if (submitButton.disabled) {
                    // Remove the email input field
                    if (emailInput) emailInput.remove();

                    // Wait 1 second before applying visual changes
                    setTimeout(() => {
                        // Style the button
                        submitButton.innerText = "You're on the list! Stay tuned for an invite.";
                        submitButton.style.backgroundColor = '#ffffff';
                        submitButton.style.color = '#000000';
                        submitButton.style.border = '2px solid #ffffff';
                        submitButton.style.cursor = 'not-allowed';
                    }, 200);

                    observer.disconnect();
                }
            });

            observer.observe(submitButton, { attributes: true, attributeFilter: ['disabled'] });
        };

        window.addEventListener('load', handleFormSubmit);

        // Cleanup
        return () => {
            events.forEach((event) => {
                document.removeEventListener(event, lazyloadRunObserver);
            });
            window.removeEventListener('load', handleFormSubmit);
        };
    }, []);

    return (
        <>
            <a className="skip-link screen-reader-text" href="#content">
                Skip to content
            </a>
            <div
                data-elementor-type="header"
                data-elementor-id="2827"
                className="elementor elementor-2827 elementor-location-header"
                data-elementor-post-type="elementor_library"
            >
                <div
                    className="elementor-element elementor-element-c9e0cb5 e-con-full e-flex e-con e-parent"
                    data-id="c9e0cb5"
                    data-element_type="container"
                    id="header"
                >
                    <div
                        className="elementor-element elementor-element-70a0379 elementor-widget__width-inherit elementor-widget elementor-widget-theme-site-logo elementor-widget-image"
                        data-id="70a0379"
                        data-element_type="widget"
                        data-widget_type="theme-site-logo.default"
                    >
                        <div className="elementor-widget-container">
                            <img
                                width="265"
                                height="85"
                                src="/images/pactto-logo-yellow.svg"
                                className="attachment-full size-full wp-image-16"
                                alt=""
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div
                data-elementor-type="wp-page"
                data-elementor-id="2717"
                className="elementor elementor-2717"
                data-elementor-post-type="page"
            >
                <div
                    className="elementor-element elementor-element-b1e6b7e e-flex e-con-boxed e-con e-parent"
                    data-id="b1e6b7e"
                    data-element_type="container"
                >
                    <div className="e-con-inner">
                        <div
                            className="elementor-element elementor-element-3001d41 e-con-full e-flex e-con e-child"
                            data-id="3001d41"
                            data-element_type="container"
                        >
                            <div
                                className="elementor-element elementor-element-7d2097d elementor-widget__width-initial elementor-widget-tablet__width-initial elementor-widget elementor-widget-heading"
                                data-id="7d2097d"
                                data-element_type="widget"
                                data-widget_type="heading.default"
                            >
                                <div className="elementor-widget-container">
                                    <h1 className="elementor-heading-title elementor-size-default">
                                        <p data-pm-slice="1 1 []">
                                            Make things together,
                                            <br />
                                            100x faster.
                                            <span style={{ fontSize: '2.5rem', letterSpacing: '-0.02em' }}></span>
                                        </p>
                                    </h1>
                                </div>
                            </div>
                            <div
                                className="elementor-element elementor-element-e51b074 elementor-widget elementor-widget-text-editor"
                                data-id="e51b074"
                                data-element_type="widget"
                                data-widget_type="text-editor.default"
                            >
                                <div className="elementor-widget-container">
                                    <p>
                                        Pactto is an AI studio for creative teams to get work done 100x faster.
                                        <br />
                                        High-quality video playback, real-time annotations, AI insights.
                                        <br />
                                        All in one beautiful smart collaborative high-res canvas.
                                    </p>
                                </div>
                            </div>
                            <div
                                className="elementor-element elementor-element-eefbbee e-flex e-con-boxed e-con e-child"
                                data-id="eefbbee"
                                data-element_type="container"
                            >
                                <div className="e-con-inner">
                                    <div
                                        className="elementor-element elementor-element-1a4782a elementor-widget elementor-widget-button"
                                        data-id="1a4782a"
                                        data-element_type="widget"
                                        data-widget_type="button.default"
                                    >
                                        <div className="elementor-widget-container">
                                            <div className="elementor-button-wrapper">
                                                <a
                                                    className="elementor-button elementor-button-link elementor-size-sm"
                                                    href="https://form.typeform.com/to/gtMtjtud"
                                                    target="_blank"
                                                    rel="noopener"
                                                >
                                                    <span className="elementor-button-content-wrapper">
                                                        <span className="elementor-button-text">Join the waitlist</span>
                                                    </span>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div
                                className="elementor-element elementor-element-a4c41ef elementor-widget elementor-widget-text-editor"
                                data-id="a4c41ef"
                                data-element_type="widget"
                                data-widget_type="text-editor.default"
                            >
                                <div className="elementor-widget-container">
                                    <p>Great for:</p>
                                </div>
                            </div>
                            <div
                                className="elementor-element elementor-element-cc1b5d9 e-con-full e-flex e-con e-child"
                                data-id="cc1b5d9"
                                data-element_type="container"
                            >
                                <div
                                    className="elementor-element elementor-element-4dc2cd0 elementor-widget elementor-widget-text-editor"
                                    data-id="4dc2cd0"
                                    data-element_type="widget"
                                    data-widget_type="text-editor.default"
                                >
                                    <div className="elementor-widget-container">
                                        <p>AI Film Shoots</p>
                                    </div>
                                </div>
                                <div
                                    className="elementor-element elementor-element-7ed5f81 elementor-widget elementor-widget-text-editor"
                                    data-id="7ed5f81"
                                    data-element_type="widget"
                                    data-widget_type="text-editor.default"
                                >
                                    <div className="elementor-widget-container">
                                        <p>Creative Reviews</p>
                                    </div>
                                </div>
                                <div
                                    className="elementor-element elementor-element-f77522e elementor-widget elementor-widget-text-editor"
                                    data-id="f77522e"
                                    data-element_type="widget"
                                    data-widget_type="text-editor.default"
                                >
                                    <div className="elementor-widget-container">
                                        <p>Presentations</p>
                                    </div>
                                </div>
                                <div
                                    className="elementor-element elementor-element-e855c28 elementor-widget elementor-widget-text-editor"
                                    data-id="e855c28"
                                    data-element_type="widget"
                                    data-widget_type="text-editor.default"
                                >
                                    <div className="elementor-widget-container">
                                        <p>Sales Pitches</p>
                                    </div>
                                </div>
                                <div
                                    className="elementor-element elementor-element-2fabc50 elementor-widget elementor-widget-text-editor"
                                    data-id="2fabc50"
                                    data-element_type="widget"
                                    data-widget_type="text-editor.default"
                                >
                                    <div className="elementor-widget-container">
                                        <p>Brainstorming</p>
                                    </div>
                                </div>
                                <div
                                    className="elementor-element elementor-element-2df043e elementor-widget elementor-widget-text-editor"
                                    data-id="2df043e"
                                    data-element_type="widget"
                                    data-widget_type="text-editor.default"
                                >
                                    <div className="elementor-widget-container">
                                        <p>Dev Dailies</p>
                                    </div>
                                </div>
                                <div
                                    className="elementor-element elementor-element-41d7e39 elementor-widget elementor-widget-text-editor"
                                    data-id="41d7e39"
                                    data-element_type="widget"
                                    data-widget_type="text-editor.default"
                                >
                                    <div className="elementor-widget-container">
                                        <p>AI Experimentation</p>
                                    </div>
                                </div>
                                <div
                                    className="elementor-element elementor-element-f99cf24 elementor-widget elementor-widget-text-editor"
                                    data-id="f99cf24"
                                    data-element_type="widget"
                                    data-widget_type="text-editor.default"
                                >
                                    <div className="elementor-widget-container">
                                        <p>+ More</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div
                    className="elementor-element elementor-element-4dcb628 e-con-full e-flex e-con e-parent"
                    data-id="4dcb628"
                    data-element_type="container"
                    data-settings='{"background_background":"classic"}'
                >
                    <div
                        className="elementor-element elementor-element-c664adf e-flex e-con-boxed e-con e-child"
                        data-id="c664adf"
                        data-element_type="container"
                    >
                        <div className="e-con-inner">
                            <div
                                className="elementor-element elementor-element-407f7f8 elementor-widget elementor-widget-image"
                                data-id="407f7f8"
                                data-element_type="widget"
                                data-widget_type="image.default"
                            >
                                <div className="elementor-widget-container">
                                    <picture>
                                        <source
                                            srcSet="/images/new-pactto-site-background.png.webp 3024w, /images/new-pactto-site-background-300x170.png.webp 300w, /images/new-pactto-site-background-1024x580.png.webp 1024w, /images/new-pactto-site-background-768x435.png.webp 768w, /images/new-pactto-site-background-1536x870.png.webp 1536w, /images/new-pactto-site-background-2048x1159.png.webp 2048w"
                                            sizes="(max-width: 3024px) 100vw, 3024px"
                                            type="image/webp"
                                        />
                                        <img
                                            fetchPriority="high"
                                            decoding="async"
                                            width="3024"
                                            height="1712"
                                            src="/images/new-pactto-site-background.png"
                                            className="attachment-full size-full wp-image-3200 webpexpress-processed"
                                            alt=""
                                            srcSet="/images/new-pactto-site-background.png 3024w, /images/new-pactto-site-background-300x170.png 300w, /images/new-pactto-site-background-1024x580.png 1024w, /images/new-pactto-site-background-768x435.png 768w, /images/new-pactto-site-background-1536x870.png 1536w, /images/new-pactto-site-background-2048x1159.png 2048w"
                                            sizes="(max-width: 3024px) 100vw, 3024px"
                                        />
                                    </picture>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div
                        className="elementor-element elementor-element-e361dee e-flex e-con-boxed e-con e-child"
                        data-id="e361dee"
                        data-element_type="container"
                        data-settings='{"background_background":"classic"}'
                    >
                        <div className="e-con-inner"></div>
                    </div>
                    <div
                        className="elementor-element elementor-element-4d82152 e-con-full e-flex e-con e-child"
                        data-id="4d82152"
                        data-element_type="container"
                    >
                        <div
                            className="elementor-element elementor-element-7bd3157 e-con-full e-flex e-con e-child"
                            data-id="7bd3157"
                            data-element_type="container"
                        >
                            <div
                                className="elementor-element elementor-element-6bf285c elementor-widget elementor-widget-text-editor"
                                data-id="6bf285c"
                                data-element_type="widget"
                                data-widget_type="text-editor.default"
                            >
                                <div className="elementor-widget-container">
                                    <p>
                                        There's a race to see who is going to be
                                        <br />
                                        the operational system of the new creative process. My bet is on Pactto.{' '}
                                        <br />
                                        Our teams are now delivering work in days instead of weeks!
                                    </p>
                                </div>
                            </div>
                            <div
                                className="elementor-element elementor-element-a06d9fb elementor-widget elementor-widget-text-editor"
                                data-id="a06d9fb"
                                data-element_type="widget"
                                data-widget_type="text-editor.default"
                            >
                                <div className="elementor-widget-container">
                                    <p>PJ Pereira, Founder, Creative Chairman – Pereira O'Dell (SF, CA)</p>
                                </div>
                            </div>
                        </div>
                        <div
                            className="elementor-element elementor-element-a13331e e-con-full e-flex e-con e-child"
                            data-id="a13331e"
                            data-element_type="container"
                        >
                            <div
                                className="elementor-element elementor-element-761fa66 elementor-widget elementor-widget-text-editor"
                                data-id="761fa66"
                                data-element_type="widget"
                                data-widget_type="text-editor.default"
                            >
                                <div className="elementor-widget-container">
                                    <p>
                                        It has transformed the way we create and present work. Pactto is the new
                                        interface for creative teams producing work using AI.
                                    </p>
                                </div>
                            </div>
                            <div
                                className="elementor-element elementor-element-edfff4e elementor-widget elementor-widget-text-editor"
                                data-id="edfff4e"
                                data-element_type="widget"
                                data-widget_type="text-editor.default"
                            >
                                <div className="elementor-widget-container">
                                    <p>
                                        Johnny Rohrbach, Co-Founder, Director of Partnerships & Operations –
                                        Silverside AI (SF, CA)
                                    </p>
                                </div>
                            </div>
                            <div
                                className="elementor-element elementor-element-4526cfa e-con-full e-flex e-con e-child"
                                data-id="4526cfa"
                                data-element_type="container"
                            >
                                <div
                                    className="elementor-element elementor-element-28b507d elementor-widget elementor-widget-button"
                                    data-id="28b507d"
                                    data-element_type="widget"
                                    data-widget_type="button.default"
                                >
                                    <div className="elementor-widget-container">
                                        <div className="elementor-button-wrapper">
                                            <a
                                                className="elementor-button elementor-button-link elementor-size-sm"
                                                href="https://form.typeform.com/to/gtMtjtud"
                                                target="_blank"
                                                rel="noopener"
                                            >
                                                <span className="elementor-button-content-wrapper">
                                                    <span className="elementor-button-text">Join the waitlist</span>
                                                </span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div
                        className="elementor-element elementor-element-21ac85f e-flex e-con-boxed e-con e-child"
                        data-id="21ac85f"
                        data-element_type="container"
                        data-settings='{"background_background":"classic"}'
                    >
                        <div className="e-con-inner">
                            <div
                                className="elementor-element elementor-element-25d1afa elementor-widget elementor-widget-text-editor"
                                data-id="25d1afa"
                                data-element_type="widget"
                                data-widget_type="text-editor.default"
                            >
                                <div className="elementor-widget-container">
                                    <p>
                                        Pactto is currently in <strong>Closed Beta.</strong>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
