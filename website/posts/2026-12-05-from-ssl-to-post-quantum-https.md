---
title: "From SSL to Post-Quantum HTTPS"
description: "What HTTPS actually proves, how quickly web security changes, and what Google, Cloudflare and Let's Encrypt are changing as the web moves towards post-quantum security."
date: 2026-12-05T00:00:00.000Z
preview: "A patch can arrive in a day, a browser can retire an old protocol in weeks, and a new kind of certificate can take years to reach the web."
draft: false
tags:
  - https
  - tls
  - web-security
  - cryptography
  - post-quantum
categories:
  - web-development
  - security
type: default
---

# From SSL to Post-Quantum HTTPS

Before I enter a password or pay for something online, I want two answers. **Am I connected to the domain I meant to visit? Can someone else read or change what I send?** A certificate helps answer the first question. The encrypted connection answers the second.

On 3 December 2026, three announcements showed how quickly that work is moving. **Google** set out a March 2027 change to which certificate authorities Chrome will trust. **Cloudflare** moved its target for completing the shift to post-quantum cryptography from 2029 to 2027, citing AI-accelerated research as one reason for moving faster. **Let's Encrypt** said it was speeding up work on a new kind of certificate designed to withstand attacks from future quantum computers, with an early February 2027 target. Browsers, network providers and certificate authorities each have a part in keeping HTTPS trustworthy. [Google Chrome's announcement](https://blog.google/security/keeping-https-connections-safe-in-chrome/) · [Cloudflare's announcement](https://blog.cloudflare.com/project-quantum-leap/) · [Let's Encrypt's plans](https://letsencrypt.org/2026/12/03/crypto-algorithms)

That week raises a question worth taking back to the early days of SSL. When researchers find a weakness, how long does it take for a fix to reach the people using the web?

We still say “SSL certificate”, even though the protocol protecting modern HTTPS is TLS. That old name makes it easy to lump together three things that have evolved at different speeds. The certificate proves the site's identity at the domain level, the handshake establishes shared secrets, and a cipher protects the traffic. Each piece can be upgraded on its own timetable. [TLS 1.3 specification](https://www.rfc-editor.org/rfc/rfc9846.html)

## What a website certificate actually proves

When I open a booking page, a trusted HTTPS connection tells me that the browser authenticated the domain in the address bar and that the traffic is protected on that connection. The domain itself still matters. A convincing imitation can have a perfectly valid certificate for its own lookalike address.

With **domain validation**, a certificate authority (CA) checks that the applicant controls the domain, then signs a certificate binding the hostname to a public key. The browser checks the hostname and follows the signatures through intermediate certificates to a root it trusts. In a typical TLS 1.3 handshake the server proves it holds the corresponding private key by signing the handshake. The browser and server also establish shared secrets and derive temporary traffic keys, which an authenticated cipher uses to protect the data in transit. Domain validation establishes control of a name. A legal identity or a merchant's reputation requires other evidence. [Let's Encrypt's issuance process](https://letsencrypt.org/how-it-works/) · [TLS 1.3 specification](https://www.rfc-editor.org/rfc/rfc9846.html)

## How 40, 64, 128 and 256 bits entered the story

Once the browser and server agree on temporary keys, they need a way to scramble what travels between them. That’s the job of a **cipher**. It protects the contents of a connection, such as a password or a booking form, as they travel across the network. Modern HTTPS also checks whether someone has tampered with that data in transit.

There are two reasons the choices changed over time. A short key can make it feasible to try enough guesses to find the right one. An algorithm can also have weaknesses of its own, even with a longer key. Early SSL offered DES and RC4 to protect traffic. Modern TLS uses options such as AES-GCM and ChaCha20-Poly1305, which combine encryption with a check that detects tampering. The names below show what changed in that part of the connection. [SSL 3.0 cipher suites](https://www.rfc-editor.org/rfc/rfc6101.html) · [TLS 1.3 cipher suites](https://www.rfc-editor.org/rfc/rfc9846.html#section-9.1)

Netscape began developing SSL in 1994 and kept SSL 1.0 internal. Its February 1995 SSL 2.0 draft listed RC4 with a full 128-bit key and an export variant with only 40 secret bits. It also listed DES as 64-bit. Eight of those bits were used for parity, leaving **56 bits of effective key strength**. Netscape Navigator 1.1 shipped SSL 2.0 in March 1995. The final SSL 3.0 specification is dated 18 November 1996, about 20 months later, and the IETF published TLS 1.0 in January 1999. TLS 1.1 followed in April 2006, TLS 1.2 in August 2008 and TLS 1.3 in August 2018. [Netscape SSL 2.0 draft](https://ssllib.sourceforge.net/SSLv2.spec.html) · [SSL and TLS history](https://www.feistyduck.com/ssl-tls-and-pki-history/) · [SSL 3.0](https://www.rfc-editor.org/rfc/rfc6101.html) · [TLS 1.0](https://www.rfc-editor.org/rfc/rfc2246.html) · [TLS 1.1](https://www.rfc-editor.org/rfc/rfc4346.html) · [TLS 1.2](https://www.rfc-editor.org/rfc/rfc5246.html) · [Original TLS 1.3 RFC](https://www.rfc-editor.org/rfc/rfc8446.html)

In November 2001, NIST standardised **AES-128, AES-192 and AES-256 together**. In June 2002, the IETF defined AES-128 and AES-256 cipher suites for TLS. AES-256 is the largest standard AES key size. The July 2026 TLS 1.3 specification still requires general-purpose implementations to support AES-128-GCM and recommends support for AES-256-GCM as well. ECDSA P-256, RSA-2048 and AES-256 use different mathematics and serve different roles. Their numbers cannot be read as a common scale for how hard the connection is to break. [NIST AES standard](https://csrc.nist.gov/pubs/fips/197/final) · [AES cipher suites for TLS](https://www.rfc-editor.org/rfc/rfc3268.html) · [Current TLS 1.3 specification](https://www.rfc-editor.org/rfc/rfc9846.html#section-9.1)

## How fast can the web respond when something breaks?

A software fix can be ready on the day a flaw becomes public. A browser update can remove an unsafe protocol in weeks. Bringing a new algorithm into browsers and servers, and replacing the certificates that connect them, can take years. Those are different jobs, so the starting and ending dates matter.

| What happened | How quickly the response arrived |
| --- | --- |
| In July 1998, the Electronic Frontier Foundation demonstrated how little protection a 56-bit DES key could offer against dedicated hardware. | The challenge key was recovered in under three days. NIST standardised AES in November 2001, and the IETF specified its first AES suites for TLS about seven months after that. |
| Heartbleed exposed a flaw in OpenSSL's implementation. | OpenSSL published the advisory and a fixed release on 7 April 2014. Operators still had to deploy it. |
| Google disclosed POODLE, a flaw in SSL 3.0, on 14 October 2014. | Firefox 34 shipped with SSL 3.0 disabled by default on 1 December, 48 days later. The IETF formally deprecated SSL 3.0 in June 2015. |
| Research found exploitable weaknesses in RC4, including its 128-bit variants. | The IETF prohibited RC4 cipher suites in TLS in February 2015. |

Heartbleed could be fixed in the implementation. POODLE could be addressed by retiring a protocol that already had successors. RC4 illustrates why a long key cannot rescue a weak cipher. Even the dates of protocol publication and retirement tell different stories. TLS 1.3 was published in August 2018, while the IETF formally deprecated TLS 1.0 and 1.1 in March 2021. [EFF's DES demonstration](https://w2.eff.org/Privacy/Crypto/Crypto_misc/DESCracker/HTML/19980716_eff_descracker_pressrel.html) · [OpenSSL's Heartbleed record](https://openssl-library.org/news/vulnerabilities/#CVE-2014-0160) · [Google's POODLE disclosure](https://security.googleblog.com/2014/10/this-poodle-bites-exploiting-ssl-30.html) · [Firefox 34 release notes](https://www.firefox.com/en-US/firefox/34.0/releasenotes/) · [SSL 3.0 deprecation](https://www.rfc-editor.org/rfc/rfc7568.html) · [RC4 prohibition](https://www.rfc-editor.org/rfc/rfc7465.html) · [TLS 1.0 and 1.1 deprecation](https://www.rfc-editor.org/rfc/rfc8996.html)

## What Let's Encrypt and Cloudflare do today

I use Let's Encrypt and Cloudflare, and they make good examples because they sit at different points in the connection. Let's Encrypt can issue the certificate for a server I run. With a Cloudflare-proxied site, Cloudflare can manage the certificate the visitor sees and make a separate protected connection back to my server.

**Let's Encrypt** is a nonprofit CA that issues free certificates and can automate renewal through ACME. It checks domain control from multiple network locations and submits all issued certificates to public Certificate Transparency logs, where unexpected issuance can be spotted. It supports website certificates with ECDSA P-256 or P-384, or RSA keys of 2,048, 3,072 or 4,096 bits. On 3 December 2026 it recommended P-384 as the default for new ECDSA requests and RSA-3072 for new RSA requests. Its own ECDSA roots and intermediates already use P-384. [Let's Encrypt FAQ](https://letsencrypt.org/docs/faq/) · [Multi-perspective validation](https://community.letsencrypt.org/t/multi-perspective-validation-geoblocking-faq/218158) · [Certificate Transparency](https://letsencrypt.org/docs/ct-logs/) · [December algorithm recommendations](https://letsencrypt.org/2026/12/03/crypto-algorithms)

**Cloudflare** uses partner CAs for publicly trusted certificates and automatically manages issuance and renewal for Universal SSL. The browser sees the edge certificate for proxied traffic. With **Full (strict)**, Cloudflare also verifies the certificate on the separate connection to the origin. Its edge supports both AES-128-GCM and AES-256-GCM in TLS 1.3. The certificate authenticates that end of the connection, while the cipher negotiated for the session protects what travels over it. [Universal SSL](https://developers.cloudflare.com/ssl/edge-certificates/universal-ssl/) · [Cloudflare's partner CAs](https://developers.cloudflare.com/ssl/reference/certificate-authorities/) · [Full (strict)](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full-strict/) · [TLS cipher suites](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/cipher-suites/)

## Why Cloudflare moved its deadline forward

**On 3 December 2026, Cloudflare moved its target for completing its post-quantum transition from 2029 to 2027.** It explicitly cited AI-accelerated research as an additional reason to move faster alongside the original quantum computing risk. A US government statement the day before said recent discoveries affected some cryptography in use and assessed the threat as neither immediate nor widespread. The public statements identify a faster migration timetable. They provide no evidence of a practical break of AES-128 or AES-256. [Cloudflare's Project Quantum Leap announcement](https://blog.cloudflare.com/project-quantum-leap/) · [US joint statement](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) · [NIST guidance on AES](https://csrc.nist.gov/projects/post-quantum-cryptography/faqs)

There are two upgrades under way. **Key agreement** protects the shared secrets that lead to the traffic keys. With a sufficiently capable quantum computer, traffic recorded today could be exposed later if its original key agreement is broken. **Authentication** protects against someone impersonating a site. NIST standardised ML-KEM for establishing shared secrets and ML-DSA for digital signatures in August 2024. Cloudflare already supports hybrid key agreement for compatible browsers and plans to issue its first post-quantum Merkle Tree Certificates in early 2027. Let's Encrypt is targeting early February 2027 for general availability of its ML-DSA-based Merkle Tree Certificates, subject to its own progress and coordination with browser and root programs. [Google Cloud on the two risks](https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls) · [NIST ML-KEM](https://csrc.nist.gov/pubs/fips/203/final) · [NIST ML-DSA](https://csrc.nist.gov/pubs/fips/204/final) · [Cloudflare's rollout](https://blog.cloudflare.com/project-quantum-leap/) · [Let's Encrypt's plans](https://letsencrypt.org/2026/12/03/crypto-algorithms)

## What Chrome's March deadline means for a website

The practical thing I would check on a site I run is the **certificate chain the visitor's browser actually sees**. On a Cloudflare-proxied site that means the public edge. On a direct connection it means the web server or gateway that terminates HTTPS.

Google says Chrome intends to stop trusting certificates that chain to a CA using an **ECDSA P-256 key** from **15 March 2027**. Affected sites would trigger a full-page warning. The policy targets CA keys in the trust chain. Google separately encourages site operators to move away from P-256 on their own server keys and adopt hybrid key agreement. Because Let's Encrypt's published ECDSA CA keys already use P-384, seeing P-256 on a Let's Encrypt website certificate alone does not establish that the chain is affected. Changing the connection to AES-256 would leave the chain exactly as it was. [Chrome's December announcement](https://blog.google/security/keeping-https-connections-safe-in-chrome/) · [Let's Encrypt's CA chains](https://letsencrypt.org/certificates/)

## What should software leaders do now?

There are two priorities. **Keep public sites working through Chrome’s March change. Then plan how to protect data that needs to stay private for years.** For a CEO, the first question is who owns each risk and when they can report back. For a CTO, it’s which systems to check first and which changes depend on a supplier.

**Before 15 March 2027.** Start with public services where a browser warning would interrupt business, such as logins, bookings and payments. Give one team ownership of checking the certificate chains visitors actually see across the CDN, load balancers and direct web servers. Where Chrome’s planned change applies, have that team arrange a replacement and verify the new chain from a browser on the public internet. [Chrome’s planned CA trust change](https://blog.google/security/keeping-https-connections-safe-in-chrome/)

**Over the next planning cycle.** Start with systems carrying data that needs to stay confidential for years. Find out where those connections are encrypted and who controls each part, then ask providers when they can offer hybrid post-quantum key agreement and when they expect to support post-quantum certificates. Those are separate capabilities. On a proxied site, check the browser-to-provider and provider-to-origin connections separately. That gives the CTO a way to decide where to pilot the new protections and the CEO a way to see which commitments depend on suppliers. [Google Cloud on post-quantum TLS](https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls) · [Cloudflare’s rollout](https://blog.cloudflare.com/project-quantum-leap/)

## Conclusion

The same two questions have mattered since Netscape. Am I talking to the right domain, and is the conversation protected? Today the web is changing how it answers both, with hybrid key agreement arriving on live connections before new certificate formats reach broad support.

For the sites I run, that means knowing who issues the public certificate, where each HTTPS connection ends, and how quickly I can change either when browser policy moves. That's a better measure of readiness than the biggest number on a certificate.
