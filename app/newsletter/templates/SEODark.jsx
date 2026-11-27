"use client";

import React from "react";
import PreviewWrapper from "../components/PreviewWrapper";

export default function SEODark({ initialData = {} }) {
  const getHtml = (absolute = false) => {
    const domain = "https://webnexdesigns.com";

    // URL helper for 100% email client compatibility (.png fallback for SVGs & clean absolute URLs)
    const getFullUrl = (path) => {
      if (!path) return "";
      let cleanPath = path;
      if (cleanPath.startsWith("https://webnexdesigns.com")) {
        cleanPath = cleanPath.replace("https://webnexdesigns.com", "");
      }
      if (cleanPath.endsWith(".svg")) {
        cleanPath = cleanPath.replace(/\.svg$/, ".png");
      }
      if (!cleanPath.startsWith("/")) {
        cleanPath = "/" + cleanPath;
      }
      return absolute ? `${domain}${cleanPath}` : cleanPath;
    };

    // Images extracted from Figma design (node 67:259)
    const logoUrl = getFullUrl("/Images/newsletter-logo-footer.png");
    const img1 = getFullUrl(
      initialData?.img1 ||
        "/Images/9464ce6b4735af8bb0247480cc4b625975605b91.png",
    );
    const img2 = getFullUrl(
      initialData?.img2 ||
        "/Images/ede62b690e7e94b81679810f322c0ab0e8d01648.png",
    );
    const img3 = getFullUrl(
      initialData?.img3 ||
        "/Images/2a087ebb79be47c4e3b79bd6bc248f1640780c90.png",
    );
    const footerLogo = getFullUrl(
      "/Images/4f470a17771eb12937d8130cea8b196b5965a258.png",
    );
    const darkFooterBg = getFullUrl(
      "/Images/93c4916366694c2a273abb8322348c948e24a775.png",
    );

    const phoneIcon = getFullUrl(
      "/Images/0b6500781f1e350fdb802d40219f094d45aff3a6.png",
    );
    const emailIcon = getFullUrl(
      "/Images/1b0f70fff5ab1af2e258ef52ac8af74f41b9cae4.png",
    );
    const addressIcon = getFullUrl(
      "/Images/94bebcb8875a35923b8202bd7d6b4628e41b63a7.png",
    );
    const instagramIcon = getFullUrl(
      "/Images/cd1f8b56676ba4886b13dcdf2a8adc9666c8f8b1.png",
    );
    const facebookIcon = getFullUrl(
      "/Images/c010808b5f390620f31f2f4da5b008ecd44b486d.png",
    );
    const linkedinIcon = getFullUrl(
      "/Images/a1820ab6c8d06b66bd3c3525399bae620a6f0f23.png",
    );

    // Text Content from Figma specs
    const title1 =
      initialData?.title1 || "Get Found By The<br/>Right Customers";

    const desc1 =
      initialData?.desc1 ||
      "Great content means nothing if no one sees it. Our SEO strategies help your website rank higher on search engines so potential customers can find you when it matters most, exactly at the moment they're searching for the products or services you offer. We optimize everything from on-page content to technical site structure, ensuring search engines can easily crawl, understand, and rank your pages.";

    const title2 = initialData?.title2 || "Data-Driven<br/>Strategies";

    const desc2 =
      initialData?.desc2 ||
      "We don't guess — we analyze. Using keyword research, competitor analysis, and performance tracking, we craft SEO strategies backed by real data and measurable results. Every recommendation we make is grounded in solid research, so you can trust that your marketing budget is being invested where it will actually move the needle, not wasted on outdated tactics.";

    const title3 = initialData?.title3 || "Long-Term,<br/>Sustainable Growth";

    const desc3 =
      initialData?.desc3 ||
      'Unlike quick fixes that fade, our SEO practices focus on sustainable, long-term growth, building your online authority and driving consistent organic traffic over time. We follow ethical, search-engine approved practices (often called "white-hat SEO") that protect your site from penalties while steadily improving your rankings, meaning the results you see today keep compounding well into the future.';

    const btnText1 = initialData?.btnText1 || "Explore Our Services";
    const btnLink1 = initialData?.btnLink1 || "/services/seo";
    const btnText2 = initialData?.btnText2 || "Our Packages";
    const btnLink2 = initialData?.btnLink2 || "/packages";
    const btnText3 = initialData?.btnText3 || "Contact Us";
    const btnLink3 = initialData?.btnLink3 || "/contact-us";

    return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <meta name="x-apple-disable-message-reformatting" />
  <title>SEO Search Engine Optimization Newsletter - Webnex Designs</title>
  
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@600;700;800&display=swap" rel="stylesheet">
  
  <style type="text/css">
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      background-color: #000000 !important;
      font-family: 'Inter', Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
    }
    table, td {
      border-collapse: collapse !important;
      mso-table-lspace: 0pt;
      mso-table-rspace: 0pt;
    }
    img {
      border: 0;
      height: auto;
      line-height: 100%;
      outline: none;
      text-decoration: none;
      -ms-interpolation-mode: bicubic;
    }
    
    @font-face {
      font-family: 'Ibrand';
      src: url('${getFullUrl("/fonts/Ibrand.woff2")}') format('woff2'),
           url('https://webnexdesigns.com/fonts/Ibrand.woff2') format('woff2'),
           url('/fonts/Ibrand.woff2') format('woff2'),
           url('/fonts/Boldonse-Regular.ttf') format('truetype');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    @media screen and (max-width: 768px) {
      .mobile-padding {
        padding: 48px 20px !important;
      }
      .mobile-title-hero {
        font-size: 38px !important;
        line-height: 1.15 !important;
        padding-bottom: 18px !important;
        text-align: center !important;
      }
      .mobile-title-sec {
        font-size: 32px !important;
        line-height: 1.2 !important;
        padding-bottom: 18px !important;
        text-align: center !important;
      }
      .mobile-body-text {
        font-size: 16px !important;
        line-height: 1.6 !important;
        padding-bottom: 28px !important;
        text-align: center !important;
      }
      .mobile-stack {
        display: block !important;
        width: 100% !important;
        max-width: 100% !important;
        direction: ltr !important;
        text-align: center !important;
      }
      .mobile-stack-img {
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        margin: 0 auto 24px auto !important;
        display: block !important;
        float: none !important;
      }
      .mobile-image-container, .mobile-stack {
        text-align: center !important;
        margin-left: auto !important;
        margin-right: auto !important;
      }
      .mobile-stack div {
        margin: 0 auto !important;
        text-align: center !important;
      }
      .mobile-center-img-only {
        display: block !important;
        margin-left: auto !important;
        margin-right: auto !important;
        text-align: center !important;
        float: none !important;
      }
      .mobile-gap {
        display: none !important;
      }
      .mobile-center {
        text-align: center !important;
      }
      table.mobile-center {
        margin: 0 auto !important;
        float: none !important;
      }
      .mobile-footer {
        padding: 48px 20px !important;
      }
      .mobile-footer-card {
        display: block !important;
        width: 100% !important;
        max-width: 100% !important;
        margin-bottom: 24px !important;
        text-align: center !important;
        box-sizing: border-box !important;
      }
      .mobile-footer-card p, 
      .mobile-footer-card td, 
      .mobile-footer-card img {
        margin-left: auto !important;
        margin-right: auto !important;
      }
      .mobile-social-card {
        height: 120px !important;
      }
      .mobile-contact-td {
        font-size: 15px !important;
        line-height: 1.5 !important;
      }
    }
  </style>
  <script type="text/javascript">
    (function() {
      try {
        var fontUrlRelative = "${getFullUrl("/fonts/Ibrand.woff2")}";
        var fontUrlAbsolute = "https://webnexdesigns.com/fonts/Ibrand.woff2";
        var fontUrlLocal = "/fonts/Ibrand.woff2";
        var fontUrlTtf = "/fonts/Boldonse-Regular.ttf";
        
        var styleEl = document.createElement("style");
        styleEl.type = "text/css";
        styleEl.id = "ibrand-font-style-script";
        styleEl.innerHTML = "@font-face { font-family: 'Ibrand'; src: url('" + fontUrlRelative + "') format('woff2'), url('" + fontUrlAbsolute + "') format('woff2'), url('" + fontUrlLocal + "') format('woff2'), url('" + fontUrlTtf + "') format('truetype'); font-weight: normal; font-style: normal; font-display: swap; }";
        (document.head || document.getElementsByTagName("head")[0]).appendChild(styleEl);

        if ("FontFace" in window) {
          var ibrandFont = new FontFace("Ibrand", "url('" + fontUrlRelative + "') format('woff2'), url('" + fontUrlAbsolute + "') format('woff2'), url('" + fontUrlLocal + "') format('woff2'), url('" + fontUrlTtf + "') format('truetype')");
          ibrandFont.load().then(function(loadedFont) {
            document.fonts.add(loadedFont);
          }).catch(function(err) {});
        }
      } catch (err) {}
    })();
  </script>
</head>
<body style="margin: 0; padding: 0; background-color: #000000;">
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #000000; table-layout: fixed;">
    
    <!-- ─── HEADER ─── -->
    <tr>
      <td align="center" style="padding: 32px 24px; background-color: #000000; background: linear-gradient(180deg, #000000 0%, #200a12 100%);">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 1350px;">
          <tr>
            <td align="center">
              <a href="https://webnexdesigns.com" target="_blank" style="text-decoration: none;">
                <img src="${logoUrl}" alt="Webnex Designs" width="260" style="display: block; width: 260px; max-width: 100%; border: 0;" />
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- ─── SECTION 1 (Text Left, Image Right) ─── -->
    <tr>
      <td align="center" class="mobile-padding" style="padding: 80px 40px; background-color: #200a12; background: linear-gradient(180deg, #200a12 0%, #170c26 100%);">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 1350px;">
          <tr>
            <td class="mobile-table" dir="rtl" style="font-size: 0; text-align: center; vertical-align: middle; direction: rtl;">
              
              <!--[if mso]>
              <table border="0" cellpadding="0" cellspacing="0" width="100%" dir="rtl"><tr><td width="53%" valign="middle" dir="rtl">
              <![endif]-->
              
              <!-- Image Div (1st in DOM -> Displays ON RIGHT on Desktop, ON TOP on Mobile!) -->
              <div class="mobile-stack" dir="ltr" style="display: inline-block; width: 53%; max-width: 710px; vertical-align: middle; direction: ltr;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td align="center" class="mobile-image-container">
                      <div style="position: relative; display: inline-block; width: 100%; text-align: center; margin: 0 auto;">
                        <img src="${img1}" alt="Showcase" class="mobile-stack-img" style="display: block; margin: 0 auto; width: 100%; max-width: 100%; height: auto; border: 0;" />
                        <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 18%; background: linear-gradient(to top, #170c26 0%, rgba(23,12,38,0.6) 45%, rgba(23,12,38,0) 100%); pointer-events: none;"></div>
                      </div>
                    </td>
                  </tr>
                </table>
              </div>

              <!--[if mso]>
              </td><td width="3%" valign="middle"></td><td width="44%" valign="middle" dir="rtl">
              <![endif]-->
              
              <div class="mobile-gap" style="display: inline-block; width: 3%; height: 1px; vertical-align: middle;"></div>
              
              <!-- Text Div (2nd in DOM -> Displays ON LEFT on Desktop, ON BOTTOM on Mobile!) -->
              <div class="mobile-stack" dir="ltr" style="display: inline-block; width: 44%; max-width: 580px; vertical-align: middle; text-align: left; direction: ltr;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td align="left" class="mobile-center mobile-title-sec" style="font-family: 'Ibrand', 'Boldonse', 'Montserrat', Arial, sans-serif; font-size: 64px; font-weight: normal; color: #ffffff; line-height: 1.13; letter-spacing: -2.06px; padding-bottom: 24px; text-transform: capitalize; text-align: left;">
                      ${title1}
                    </td>
                  </tr>
                  <tr>
                    <td align="left" class="mobile-center mobile-body-text" style="font-family: 'Inter', Arial, sans-serif; font-size: 21px; line-height: 38px; color: #ffffff; padding-bottom: 32px; font-weight: 400; text-align: left;">
                      ${desc1}
                    </td>
                  </tr>
                  <tr>
                    <td align="left" class="mobile-center" style="padding-bottom: 10px; text-align: left;">
                      <table border="0" cellpadding="0" cellspacing="0" class="mobile-center" align="left" style="text-align: left;">
                        <tr>
                          <td align="center" bgcolor="#3a82f7" style="border-radius: 55px;">
                            <a href="https://webnexdesigns.com${btnLink1}" target="_blank" style="font-family: 'Ibrand', 'Boldonse', 'Montserrat', Arial, sans-serif; font-size: 20px; color: #ffffff; text-decoration: none; padding: 18px 36px; display: inline-block; font-weight: normal; text-transform: uppercase; letter-spacing: 0.05em;">
                              ${btnText1}
                            </a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </div>

              <!--[if mso]>
                  </td></tr></table>
              <![endif]-->
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- ─── SECTION 2 (Image Left, Text Right) ─── -->
    <tr>
      <td align="center" class="mobile-padding" style="padding: 80px 40px; background-color: #170c26; background: linear-gradient(180deg, #170c26 0%, #1e0524 100%);">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 1350px;">
          <tr>
            <td style="font-size: 0; text-align: center; vertical-align: middle;">
              
              <!--[if mso]>
              <table border="0" cellpadding="0" cellspacing="0" width="100%"><tr><td width="53%" valign="middle">
              <![endif]-->
              
              <!-- Image Div (Centered on Mobile Only!) -->
              <div class="mobile-stack mobile-center-img-only" style="display: inline-block; width: 53%; max-width: 710px; vertical-align: middle; text-align: center; margin: 0 auto;">
                <div class="mobile-center-img-only" style="position: relative; display: inline-block; width: 100%; text-align: center; margin: 0 auto;">
                  <img src="${img2}" alt="Showcase" class="mobile-stack-img mobile-center-img-only" style="display: block; margin: 0 auto; width: 100%; max-width: 100%; height: auto; border: 0;" />
                  <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 18%; background: linear-gradient(to top, #1e0524 0%, rgba(30,5,36,0.6) 45%, rgba(30,5,36,0) 100%); pointer-events: none;"></div>
                </div>
              </div>
              
              <!--[if mso]>
              </td><td width="3%" valign="middle"></td><td width="44%" valign="middle">
              <![endif]-->
              
              <div class="mobile-gap" style="display: inline-block; width: 3%; height: 1px; vertical-align: middle;"></div>
              
              <!-- Text Div -->
              <div class="mobile-stack" style="display: inline-block; width: 44%; max-width: 580px; vertical-align: middle; text-align: left;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td align="left" class="mobile-center mobile-title-sec" style="font-family: 'Ibrand', 'Boldonse', 'Montserrat', Arial, sans-serif; font-size: 64px; font-weight: normal; color: #ffffff; line-height: 1.13; letter-spacing: -2.06px; padding-bottom: 24px; text-transform: capitalize; text-align: left;">
                      ${title2}
                    </td>
                  </tr>
                  <tr>
                    <td align="left" class="mobile-center mobile-body-text" style="font-family: 'Inter', Arial, sans-serif; font-size: 21px; line-height: 38px; color: #ffffff; padding-bottom: 32px; font-weight: 400; text-align: left;">
                      ${desc2}
                    </td>
                  </tr>
                  <tr>
                    <td align="left" class="mobile-center" style="padding-bottom: 10px; text-align: left;">
                      <table border="0" cellpadding="0" cellspacing="0" class="mobile-center" align="left" style="text-align: left;">
                        <tr>
                          <td align="center" bgcolor="#3a82f7" style="border-radius: 55px;">
                            <a href="https://webnexdesigns.com${btnLink2}" target="_blank" style="font-family: 'Ibrand', 'Boldonse', 'Montserrat', Arial, sans-serif; font-size: 20px; color: #ffffff; text-decoration: none; padding: 18px 36px; display: inline-block; font-weight: normal; text-transform: uppercase; letter-spacing: 0.05em;">
                              ${btnText2}
                            </a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </div>
              <!--[if mso]>
                  </td></tr></table>
              <![endif]-->
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- ─── SECTION 3 (Text Left, Image Right) ─── -->
    <tr>
      <td align="center" class="mobile-padding" style="padding: 80px 40px; background-color: #1e0524; background: linear-gradient(180deg, #1e0524 0%, #000000 100%);">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 1350px;">
          <tr>
            <td class="mobile-table" dir="rtl" style="font-size: 0; text-align: center; vertical-align: middle; direction: rtl;">
              
              <!--[if mso]>
              <table border="0" cellpadding="0" cellspacing="0" width="100%" dir="rtl"><tr><td width="53%" valign="middle" dir="rtl">
              <![endif]-->
              
              <!-- Image Div (1st in DOM -> Displays ON RIGHT on Desktop, ON TOP on Mobile!) -->
              <div class="mobile-stack" dir="ltr" style="display: inline-block; width: 53%; max-width: 710px; vertical-align: middle; direction: ltr;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td align="center" class="mobile-image-container">
                      <div style="position: relative; display: inline-block; width: 100%; text-align: center; margin: 0 auto;">
                        <img src="${img3}" alt="Showcase" class="mobile-stack-img" style="display: block; margin: 0 auto; width: 100%; max-width: 100%; height: auto; border: 0;" />
                        <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 18%; background: linear-gradient(to top, #000000 0%, rgba(0,0,0,0.6) 45%, rgba(0,0,0,0) 100%); pointer-events: none;"></div>
                      </div>
                    </td>
                  </tr>
                </table>
              </div>

              <!--[if mso]>
              </td><td width="3%" valign="middle"></td><td width="44%" valign="middle" dir="rtl">
              <![endif]-->
              
              <div class="mobile-gap" style="display: inline-block; width: 3%; height: 1px; vertical-align: middle;"></div>
              
              <!-- Text Div (2nd in DOM -> Displays ON LEFT on Desktop, ON BOTTOM on Mobile!) -->
              <div class="mobile-stack" dir="ltr" style="display: inline-block; width: 44%; max-width: 580px; vertical-align: middle; text-align: left; direction: ltr;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td align="left" class="mobile-center mobile-title-sec" style="font-family: 'Ibrand', 'Boldonse', 'Montserrat', Arial, sans-serif; font-size: 64px; font-weight: normal; color: #ffffff; line-height: 1.13; letter-spacing: -2.06px; padding-bottom: 24px; text-transform: capitalize; text-align: left;">
                      ${title3}
                    </td>
                  </tr>
                  <tr>
                    <td align="left" class="mobile-center mobile-body-text" style="font-family: 'Inter', Arial, sans-serif; font-size: 21px; line-height: 38px; color: #ffffff; padding-bottom: 32px; font-weight: 400; text-align: left;">
                      ${desc3}
                    </td>
                  </tr>
                  <tr>
                    <td align="left" class="mobile-center" style="padding-bottom: 10px; text-align: left;">
                      <table border="0" cellpadding="0" cellspacing="0" class="mobile-center" align="left" style="text-align: left;">
                        <tr>
                          <td align="center" bgcolor="#3a82f7" style="border-radius: 55px;">
                            <a href="https://webnexdesigns.com${btnLink3}" target="_blank" style="font-family: 'Ibrand', 'Boldonse', 'Montserrat', Arial, sans-serif; font-size: 20px; color: #ffffff; text-decoration: none; padding: 18px 36px; display: inline-block; font-weight: normal; text-transform: uppercase; letter-spacing: 0.05em;">
                              ${btnText3}
                            </a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </div>

              <!--[if mso]>
                  </td></tr></table>
              <![endif]-->
            </td>
          </tr>
        </table>
      </td>
    </tr>
    
    <!-- ─── DARK FOOTER (FROSTED GLASS CARDS) ─── -->
    <tr>
      <td align="center" class="mobile-footer" style="background-color: #000000; padding: 80px 40px; background: linear-gradient(to bottom, #000000 0%, rgba(0,0,0,0.5) 20%, rgba(0,0,0,0.5) 100%), url('${darkFooterBg}') center bottom / cover no-repeat #000000; vertical-align: top;">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 1350px;">
          <tr>
            <td align="center" style="font-size: 0; text-align: center;">
              
              <!--[if mso]>
              <table border="0" cellpadding="0" cellspacing="0" width="100%"><tr><td width="48%" valign="top">
              <![endif]-->
              
              <!-- LEFT COLUMN (About + Copyright) -->
              <div class="mobile-footer-card" style="display: inline-block; width: 48%; max-width: 640px; vertical-align: top; text-align: left;">
                
                <!-- About Frosted Card -->
                <div style="background: linear-gradient(to bottom, rgba(81,81,81,0.34), rgba(54,54,54,0.23)); border-radius: 35px; border: 1px solid rgba(255, 255, 255, 0.08); box-shadow: 0px 4px 32px rgba(0,0,0,0.06); text-align: left;">
                  <table border="0" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                      <td style="padding: 40px;">
                        <a href="https://webnexdesigns.com" target="_blank" style="text-decoration: none;">
                          <img src="${footerLogo}" alt="Webnex Designs" width="313" style="display: block; width: 313px; max-width: 100%; border: 0; margin-bottom: 30px;" />
                        </a>
                        <p style="font-family: 'Inter', Arial, sans-serif; font-size: 18px; line-height: 1.6; color: #ffffff; margin: 0;">
                          We are a team of experienced professionals dedicated to providing top-notch services to our clients. With a focus on quality and customer satisfaction, we strive to exceed expectations and deliver exceptional results.
                        </p>
                      </td>
                    </tr>
                  </table>
                </div>

                <!-- Vertical Gap -->
                <div style="height: 30px; font-size: 1px; line-height: 20px;">&nbsp;</div>

                <!-- Copyright Frosted Card -->
                <div style="background: linear-gradient(to bottom, rgba(81,81,81,0.34), rgba(54,54,54,0.23)); border-radius: 35px; border: 1px solid rgba(255, 255, 255, 0.08); box-shadow: 0px 4px 32px rgba(0,0,0,0.06);">
                  <table border="0" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                      <td align="center" style="padding: 24px; font-family: 'Inter', Arial, sans-serif; font-size: 15px; font-weight: bold; color: #ffffff;">
                        Copyright © 2026 - All rights reserve to Webnex Design
                      </td>
                    </tr>
                  </table>
                </div>

              </div>

              <!--[if mso]>
              </td><td width="4%"></td><td width="48%" valign="top">
              <![endif]-->
              
              <!-- Column Gap for Non-MSO -->
              <div class="mobile-gap" style="display: inline-block; width: 3%; max-width: 30px; height: 1px; vertical-align: top;"></div>

              <!-- RIGHT COLUMN (Contact + Socials) -->
              <div class="mobile-footer-card" style="display: inline-block; width: 48%; max-width: 640px; vertical-align: top; text-align: left;">
                
                <!-- Contact Frosted Card -->
                <div style="background: linear-gradient(to bottom, rgba(81,81,81,0.57), rgba(54,54,54,0.39)); border-radius: 35px; border: 1px solid rgba(255, 255, 255, 0.08); box-shadow: 0px 4px 32px rgba(0,0,0,0.06); text-align: left;">
                  <table border="0" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                      <td style="padding: 40px;">
                        <table border="0" cellpadding="0" cellspacing="0" width="100%">
                          <tr>
                            <td width="45" valign="top" style="padding-bottom: 16px; text-align: left;">
                              <img src="${phoneIcon}" alt="Phone" width="24" height="24" style="display: inline-block; width: 24px; height: 24px; max-width: 24px; max-height: 24px; border: 0;" />
                            </td>
                            <td valign="middle" class="mobile-contact-td" style="padding-bottom: 16px; font-family: 'Inter', Arial, sans-serif; font-size: 19px; font-weight: 500; color: #ffffff;">
                              <a href="tel:8888320605" style="color: #ffffff; text-decoration: none;">(888) 832-0605</a> &nbsp;|&nbsp; <a href="tel:7168121720" style="color: #ffffff; text-decoration: none;">(716) 812-1720</a>
                            </td>
                          </tr>
                          <tr>
                            <td width="45" valign="top" style="padding-bottom: 16px; text-align: left;">
                              <img src="${emailIcon}" alt="Email" width="26" height="20" style="display: inline-block; width: 26px; height: 20px; max-width: 26px; max-height: 20px; border: 0;" />
                            </td>
                            <td valign="middle" class="mobile-contact-td" style="padding-bottom: 16px; font-family: 'Inter', Arial, sans-serif; font-size: 19px; font-weight: 500; color: #ffffff;">
                              <a href="mailto:info@webnexdesigns.com" style="color: #ffffff; text-decoration: none;">info@webnexdesigns.com</a>
                            </td>
                          </tr>
                          <tr>
                            <td width="45" valign="top" style="text-align: left;">
                              <img src="${addressIcon}" alt="Address" width="22" height="26" style="display: inline-block; width: 22px; height: 26px; max-width: 22px; max-height: 26px; border: 0;" />
                            </td>
                            <td valign="middle" class="mobile-contact-td" style="font-family: 'Inter', Arial, sans-serif; font-size: 19px; font-weight: 500; color: #ffffff; line-height: 1.4;">
                              151 Broadway Suite 310, Providence, RI 02903
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </div>

                <!-- Vertical Gap -->
                <div style="height: 20px; font-size: 1px; line-height: 20px;">&nbsp;</div>

                <!-- Social Frosted Cards -->
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td width="31%" align="center">
                      <div class="mobile-social-card" style="background: linear-gradient(to bottom, rgba(81,81,81,0.57), rgba(54,54,54,0.39)); border-radius: 35px; border: 1px solid rgba(255, 255, 255, 0.08); box-shadow: 0px 4px 32px rgba(0,0,0,0.06); text-align: center; height: 200px;">
                        <table border="0" cellpadding="0" cellspacing="0" width="100%" height="100%">
                          <tr>
                            <td align="center" valign="middle">
                              <a href="https://www.instagram.com/webnexdesigns/" target="_blank" style="display: inline-block;">
                                <img src="${instagramIcon}" alt="Instagram" width="46" height="46" style="display: block; width: 46px; height: 46px; max-width: 46px; max-height: 46px; border: 0;" />
                              </a>
                            </td>
                          </tr>
                        </table>
                      </div>
                    </td>
                    <td width="15"></td>
                    <td width="31%" align="center">
                      <div class="mobile-social-card" style="background: linear-gradient(to bottom, rgba(81,81,81,0.57), rgba(54,54,54,0.39)); border-radius: 35px; border: 1px solid rgba(255, 255, 255, 0.08); box-shadow: 0px 4px 32px rgba(0,0,0,0.06); text-align: center; height: 200px;">
                        <table border="0" cellpadding="0" cellspacing="0" width="100%" height="100%">
                          <tr>
                            <td align="center" valign="middle">
                              <a href="https://www.facebook.com/webnexdesigns" target="_blank" style="display: inline-block;">
                                <img src="${facebookIcon}" alt="Facebook" width="28" height="34" style="display: block; width: 28px; height: 34px; max-width: 28px; max-height: 34px; border: 0;" />
                              </a>
                            </td>
                          </tr>
                        </table>
                      </div>
                    </td>
                    <td width="15"></td>
                    <td width="31%" align="center">
                      <div class="mobile-social-card" style="background: linear-gradient(to bottom, rgba(81,81,81,0.57), rgba(54,54,54,0.39)); border-radius: 35px; border: 1px solid rgba(255, 255, 255, 0.08); box-shadow: 0px 4px 32px rgba(0,0,0,0.06); text-align: center; height: 200px;">
                        <table border="0" cellpadding="0" cellspacing="0" width="100%" height="100%">
                          <tr>
                            <td align="center" valign="middle">
                              <a href="https://www.linkedin.com/company/webnexdesigns" target="_blank" style="display: inline-block;">
                                <img src="${linkedinIcon}" alt="LinkedIn" width="46" height="46" style="display: block; width: 46px; height: 46px; max-width: 46px; max-height: 46px; border: 0;" />
                              </a>
                            </td>
                          </tr>
                        </table>
                      </div>
                    </td>
                  </tr>
                </table>

              </div>

              <!--[if mso]>
              </td></tr></table>
              <![endif]-->
                  </td>
                </tr>
              </table>
              
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-top: 40px;">
                <tr>
                  <td align="center" style="font-size: 11px; color: #888888; line-height: 1.6;">
                    You are receiving this email because you opted in to receive marketing updates from Webnex Designs.<br />
                    <a href="https://hdtk5.r.bh.d.sendibt3.com/mk/un/v2/sh/1f8JAEippe9lbenYPyMZBmcbUn/7-JGZSjkP83w" target="_blank" style="color: #cccccc; text-decoration: underline;">Unsubscribe</a> | 
                    <a href="https://webnexdesigns.com/privacy-policy" target="_blank" style="color: #cccccc; text-decoration: underline;">Privacy Policy</a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>
        </table>
      </td>
    </tr>
      
  </table>
</body>
</html>`;
  };

  return <PreviewWrapper getHtml={getHtml} />;
}
