"use client";

import React from "react";
import PreviewWrapper from "../components/PreviewWrapper";

export default function WebsiteDevelopment({ initialData }) {
  const getHtml = (absolute = false) => {
    const domain = absolute ? "https://webnexdesigns.com" : "";
    const isDark = initialData.theme === "dark";
    const isFigmaDark = false;

    const pageBg = isDark ? "#000000" : "#ffffff";
    const textColor = isDark ? "#ffffff" : "#111111";
    const subTextColor = isDark ? "#cccccc" : "#333333";

    // Choose logo matching the theme
    const logoUrl =
      domain +
      (isDark
        ? "/Images/newsletter-logo-footer.png"
        : "/Images/newsletter-logo-header.png");

    const img1 = domain + initialData.img1;
    const img2 = domain + initialData.img2;
    const img3 = domain + initialData.img3;
    const footerLogo = isFigmaDark
      ? domain + "/Images/4f470a17771eb12937d8130cea8b196b5965a258.png"
      : domain + "/Images/newsletter-logo-footer.png";
    const darkFooterBg =
      domain + "/Images/93c4916366694c2a273abb8322348c948e24a775.png";

    const title1HtmlText =
      initialData.title1 && (initialData.title1.includes("<span") || isDark)
        ? initialData.title1
        : isDark
          ? initialData.title1 // fallback if no span
          : `Make A <span style="color: #3a82f7;">Strong</span> First <span style="color: #3a82f7;">Impression</span>`;

    const title2HtmlText =
      initialData.title2 && (initialData.title2.includes("<span") || isDark)
        ? initialData.title2
        : isDark
          ? initialData.title2
          : `<span style="color: #3a82f7;">Design</span> That Delivers <span style="color: #3a82f7;">Results</span>`;

    const title3HtmlText =
      initialData.title3 && (initialData.title3.includes("<span") || isDark)
        ? initialData.title3
        : isDark
          ? initialData.title3
          : `Build For <span style="color: #3a82f7;">Long-Term Success</span>`;

    const headerBgStyle = isFigmaDark
      ? `background-color: #000000; background: linear-gradient(180deg, #000000 0%, #2d0e12 100%);`
      : `background-color: ${pageBg};`;

    const baseHtmlTop = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Webnex Designs Newsletter</title>
  
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Montserrat:wght@700&display=swap" rel="stylesheet">
  
  <style type="text/css">
    body {
      margin: 0;
      padding: 0;
      background-color: ${pageBg};
      font-family: Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    table, td {
      border-collapse: collapse;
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
      src: url('https://webnexdesigns.com/fonts/Ibrand.woff2') format('woff2');
      font-weight: normal;
      font-style: normal;
    }

    @media screen and (max-width: 600px) {
      .mobile-padding {
        padding: 40px 20px !important;
      }
      .mobile-title {
        font-size: 32px !important;
        line-height: 1.2 !important;
        padding-bottom: 16px !important;
        text-align: center !important;
      }
      .mobile-table {
        display: block !important;
        width: 100% !important;
      }
      .mobile-stack {
        display: block !important;
        width: 100% !important;
        max-width: 100% !important;
      }
      .mobile-stack-img {
        width: 100% !important;
        height: auto !important;
        margin-bottom: 30px !important;
      }
      .mobile-gap {
        display: none !important;
      }
      .mobile-order-1 {
        display: table-header-group !important;
      }
      .mobile-order-2 {
        display: table-footer-group !important;
      }
      .mobile-center {
        text-align: center !important;
      }
      .mobile-image-container {
        padding-bottom: 20px !important;
      }
      .mobile-footer {
        padding: 40px 20px !important;
      }
      .mobile-footer-card {
        display: block !important;
        width: 100% !important;
        max-width: 100% !important;
        margin-bottom: 20px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: ${pageBg};">
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: ${pageBg};">
    
    <!-- ─── HEADER ─── -->
    <tr>
      <td align="center" style="padding: 24px; ${headerBgStyle}">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 1310px;">
          <tr>
            <td align="center">
              <a href="https://webnexdesigns.com" target="_blank" style="text-decoration: none;">
                <img src="${logoUrl}" alt="Webnex Designs" width="224" style="display: block; width: 224px; border: 0;" />
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>`;

    let contentHtml = "";
    // ─── LIGHT ORIGINAL LAYOUT ───
    contentHtml = `
    <!-- ─── SECTION 1 ─── -->
    <tr>
      <td align="center" class="mobile-padding" style="padding: 80px 40px; background-color: ${pageBg};">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 1310px;">
          <tr>
            <td class="mobile-table" style="font-size: 0; text-align: center; vertical-align: middle;">
              
              <!-- Text Block (Left) -->
              <!--[if mso]>
              <table border="0" cellpadding="0" cellspacing="0" width="100%"><tr><td width="50%" valign="middle">
              <![endif]-->
              <div class="mobile-stack mobile-order-2" style="display: inline-block; width: 40%; max-width: 510px; vertical-align: middle; text-align: left;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td class="mobile-center mobile-title" style="font-family: Georgia, serif; font-size: 56px; font-weight: bold; color: ${textColor}; line-height: 1.13; padding-bottom: 24px; text-transform: capitalize;">
                      ${title1HtmlText}
                    </td>
                  </tr>
                  <tr>
                    <td class="mobile-center" style="font-size: 17px; line-height: 1.75; color: ${subTextColor}; padding-bottom: 32px; font-weight: 400;">
                      ${initialData.desc1}
                    </td>
                  </tr>
                  <tr>
                    <td align="left" class="mobile-center" style="padding-bottom: 10px; text-align: left;">
                      <table border="0" cellpadding="0" cellspacing="0" class="mobile-center" align="left" style="text-align: left;">
                        <tr>
                          <td align="center" bgcolor="#3a82f7" style="border-radius: 55px;">
                            <a href="https://webnexdesigns.com${initialData.btnLink1}" target="_blank" style="font-size: 16px; color: #ffffff; text-decoration: none; padding: 18px 36px; display: inline-block; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">
                              ${initialData.btnText1}
                            </a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </div>
              <!--[if mso]>
              </td><td width="50%" valign="middle">
              <![endif]-->
              
              <div class="mobile-gap" style="display: inline-block; width: 4%; height: 1px; vertical-align: middle;"></div>
              
              <!-- Image Block (Right) -->
              <div class="mobile-stack mobile-order-1" style="display: inline-block; width: 56%; max-width: 710px; vertical-align: middle;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td align="center" class="mobile-image-container">
                      <img src="${img1}" alt="Showcase" class="mobile-stack-img" style="display: block; width: 100%; max-width: 100%; height: auto; border: 0;" />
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

    <!-- ─── SECTION 2 ─── -->
    <tr>
      <td align="center" class="mobile-padding" style="padding: 80px 40px; background-color: ${isDark ? "#111111" : "#f9f9f9"};">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 1310px;">
          <tr>
            <td class="mobile-table" style="font-size: 0; text-align: center; vertical-align: middle;">
              
              <!--[if mso]>
              <table border="0" cellpadding="0" cellspacing="0" width="100%"><tr><td width="50%" valign="middle">
              <![endif]-->
              
              <!-- Image Block (Left) -->
              <div class="mobile-stack mobile-order-1" style="display: inline-block; width: 56%; max-width: 710px; vertical-align: middle;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td align="center" class="mobile-image-container">
                      <img src="${img2}" alt="Showcase" class="mobile-stack-img" style="display: block; width: 100%; max-width: 100%; height: auto; border: 0;" />
                    </td>
                  </tr>
                </table>
              </div>
              
              <!--[if mso]>
              </td><td width="50%" valign="middle">
              <![endif]-->
              
              <div class="mobile-gap" style="display: inline-block; width: 4%; height: 1px; vertical-align: middle;"></div>
              
              <!-- Text Block (Right) -->
              <div class="mobile-stack mobile-order-2" style="display: inline-block; width: 40%; max-width: 510px; vertical-align: middle; text-align: left;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td class="mobile-center mobile-title" style="font-family: Georgia, serif; font-size: 56px; font-weight: bold; color: ${textColor}; line-height: 1.13; padding-bottom: 24px; text-transform: capitalize;">
                      ${title2HtmlText}
                    </td>
                  </tr>
                  <tr>
                    <td class="mobile-center" style="font-size: 17px; line-height: 1.75; color: ${subTextColor}; padding-bottom: 32px; font-weight: 400;">
                      ${initialData.desc2}
                    </td>
                  </tr>
                  <tr>
                    <td align="left" class="mobile-center" style="padding-bottom: 10px; text-align: left;">
                      <table border="0" cellpadding="0" cellspacing="0" class="mobile-center" align="left" style="text-align: left;">
                        <tr>
                          <td align="center" bgcolor="#3a82f7" style="border-radius: 55px;">
                            <a href="https://webnexdesigns.com${initialData.btnLink2}" target="_blank" style="font-size: 16px; color: #ffffff; text-decoration: none; padding: 18px 36px; display: inline-block; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">
                              ${initialData.btnText2}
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

    <!-- ─── SECTION 3 ─── -->
    <tr>
      <td align="center" class="mobile-padding" style="padding: 80px 40px; background-color: ${pageBg};">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 1310px;">
          <tr>
            <td class="mobile-table" style="font-size: 0; text-align: center; vertical-align: middle;">
              
              <!-- Text Block (Left) -->
              <!--[if mso]>
              <table border="0" cellpadding="0" cellspacing="0" width="100%"><tr><td width="50%" valign="middle">
              <![endif]-->
              <div class="mobile-stack mobile-order-2" style="display: inline-block; width: 40%; max-width: 510px; vertical-align: middle; text-align: left;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td class="mobile-center mobile-title" style="font-family: Georgia, serif; font-size: 56px; font-weight: bold; color: ${textColor}; line-height: 1.13; padding-bottom: 24px; text-transform: capitalize;">
                      ${title3HtmlText}
                    </td>
                  </tr>
                  <tr>
                    <td class="mobile-center" style="font-size: 17px; line-height: 1.75; color: ${subTextColor}; padding-bottom: 32px; font-weight: 400;">
                      ${initialData.desc3}
                    </td>
                  </tr>
                  <tr>
                    <td align="left" class="mobile-center" style="padding-bottom: 10px; text-align: left;">
                      <table border="0" cellpadding="0" cellspacing="0" class="mobile-center" align="left" style="text-align: left;">
                        <tr>
                          <td align="center" bgcolor="#3a82f7" style="border-radius: 55px;">
                            <a href="https://webnexdesigns.com${initialData.btnLink3}" target="_blank" style="font-size: 16px; color: #ffffff; text-decoration: none; padding: 18px 36px; display: inline-block; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">
                              ${initialData.btnText3}
                            </a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </div>
              <!--[if mso]>
              </td><td width="50%" valign="middle">
              <![endif]-->
              
              <div class="mobile-gap" style="display: inline-block; width: 4%; height: 1px; vertical-align: middle;"></div>
              
              <!-- Image Block (Right) -->
              <div class="mobile-stack mobile-order-1" style="display: inline-block; width: 56%; max-width: 710px; vertical-align: middle;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td align="center" class="mobile-image-container">
                      <img src="${img3}" alt="Showcase" class="mobile-stack-img" style="display: block; width: 100%; max-width: 100%; height: auto; border: 0;" />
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
    
    <!-- ─── FOOTER ─── -->
    <tr>
      <td align="center" class="mobile-footer" style="background-color: ${isDark ? "#111111" : "#f9f9f9"}; padding: 60px 40px;">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 1310px;">
          <tr>
            <td align="center" style="padding-bottom: 40px;">
              <a href="https://webnexdesigns.com" target="_blank" style="text-decoration: none;">
                <img src="${footerLogo}" alt="Webnex Designs" width="224" style="display: block; width: 224px; border: 0;" />
              </a>
            </td>
          </tr>
          <tr>
            <td align="center">
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <!--[if mso]>
                  <td width="50%" valign="middle">
                  <![endif]-->
                  <div class="mobile-stack" style="display: inline-block; width: 48%; max-width: 610px; vertical-align: middle; text-align: left;">
                    <table border="0" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td class="mobile-center" style="font-size: 14px; color: ${subTextColor}; font-weight: bold; line-height: 1.6; padding-bottom: 8px;">
                          Webnex Designs
                        </td>
                      </tr>
                      <tr>
                        <td class="mobile-center" style="font-size: 14px; color: ${subTextColor}; line-height: 1.6;">
                          151 Broadway Suite 310<br />Providence, RI 02903
                        </td>
                      </tr>
                    </table>
                  </div>
                  <!--[if mso]>
                  </td><td width="50%" valign="middle" align="right">
                  <![endif]-->
                  <div class="mobile-stack" style="display: inline-block; width: 48%; max-width: 610px; vertical-align: middle; text-align: right;">
                    <table border="0" cellpadding="0" cellspacing="0" align="right" class="mobile-center">
                      <tr>
                        <td style="padding: 0 8px; vertical-align: middle;">
                          <a href="https://www.instagram.com/webnexdesigns/" target="_blank">
                            <img src="${domain}/Images/cd1f8b56676ba4886b13dcdf2a8adc9666c8f8b1.png" alt="Instagram" width="20" height="20" style="display: inline-block !important; border: 0;" />
                          </a>
                        </td>
                        <td style="padding: 0 8px; vertical-align: middle;">
                          <a href="https://www.linkedin.com/company/webnexdesigns" target="_blank">
                            <img src="${domain}/Images/a1820ab6c8d06b66bd3c3525399bae620a6f0f23.png" alt="LinkedIn" width="20" height="20" style="display: inline-block !important; border: 0;" />
                          </a>
                        </td>
                      </tr>
                    </table>
                  </div>
                  <!--[if mso]>
                  </td></tr></table>
                  <![endif]-->
                </tr>

                <tr>
                  <td align="center" class="mobile-footer-spacer" style="font-size: 11px; color: #888888; line-height: 1.6; padding-top: 150px;">
                    You are receiving this email because you opted in to receive marketing updates from Webnex Designs.<br />
                    <a href="https://hdtk5.r.bh.d.sendibt3.com/mk/un/v2/sh/1f8JAEippe9lbenYPyMZBmcbUn/7-JGZSjkP83w" target="_blank" style="color: #cccccc; text-decoration: underline; margin-right: 6px;">Unsubscribe</a> | 
                    <a href="https://webnexdesigns.com/privacy-policy" target="_blank" style="color: #cccccc; text-decoration: underline; margin-left: 6px;">Privacy Policy</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
      `;
    const baseHtmlBottom = `
  </table>
</body>
</html>`;

    return baseHtmlTop + contentHtml + baseHtmlBottom;
  };

  return <PreviewWrapper getHtml={getHtml} />;
}
