import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  No,
  PickGrid,
  SiteLink,
  Yes,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "dropbox-vs-google-photos-for-photographers",
  title: "Dropbox vs Google Photos for Photographers: Storage, RAW Files and Client Sharing",
  seoTitle: "Dropbox vs Google Photos for Photographers (2027)",
  description:
    "Google Photos and Dropbox both sell 2 TB plans near $9.99 a month, but only Dropbox keeps every file type as-is. Compare RAW support, sharing and backups.",
  excerpt:
    "Google Photos is a photo library; Dropbox is file storage and sync. For photographers that difference decides RAW support, compression, how clients see your work and how you back up a business. Here is a side-by-side with official prices and limits.",
  category: "media-delivery",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  disclosure: true,
  primaryKeyword: "dropbox vs google photos",
  secondaryKeywords: [
    "google photos vs dropbox",
    "dropbox or google photos for photographers",
    "google photos for professional photographers",
    "does google photos support raw files",
    "dropbox for photo backup",
    "google photos storage saver vs original quality",
    "best cloud storage for photographers",
  ],
  readingMinutes: 12,
  cover: {
    variant: "versus",
    tint: "amber",
    label: "Head to Head",
    alt: "Illustration of two storage options side by side, a photo library and a file folder",
  },
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>Different products.</strong> Google Photos is a photo and video library; Dropbox stores and syncs any
        file exactly as you upload it.
      </>,
      <>
        <strong>Price is a wash:</strong> both list 2 TB plans around $9.99 a month. Google&apos;s 15 GB free tier beats
        Dropbox&apos;s 2 GB.
      </>,
      <>
        <strong>For RAW files, catalogs and client folders,</strong> Dropbox fits better. Google Photos backs up
        &quot;most RAW files&quot; but caps photos at 200 MB and videos at 10 GB.
      </>,
      <>
        <strong>For client delivery, neither is ideal.</strong> No branding on the cheap plans, no approvals, and no way
        to tie downloads to payment.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Dropbox vs Google Photos</strong> is less a contest than a choice between two kinds of product: Google
        Photos is a photo library that organizes and shares pictures, while Dropbox is file storage that keeps any file,
        including RAW files and Lightroom catalogs, exactly as you saved it. For a working photographer, Dropbox is
        usually the better home for business files, and Google Photos is better for browsing and casual sharing.
      </p>
      <p>
        Both cost about the same for 2 TB, so the real differences are what each does to your files, which formats it
        handles, and what a client sees when you send a link. I started ShootPortal partly because delivering listing
        photos through a <BlogLink slug="google-drive-alternative-for-photographers">Google Drive folder</BlogLink> looked unprofessional to agents, so the client side matters here as much as
        storage.
      </p>
      <p>
        Every price and limit below comes from Google&apos;s and Dropbox&apos;s official pages, checked December 16,
        2026. If you are deciding between Google <em>Drive</em> and Dropbox instead, read our{" "}
        <BlogLink slug="google-drive-vs-dropbox-photo-delivery">Google Drive vs Dropbox for photographers</BlogLink>{" "}
        comparison.
      </p>
    </>
  ),
  sections: [
    {
      id: "difference",
      title: "Dropbox vs Google Photos: what is the difference?",
      tocLabel: "The difference",
      body: () => (
        <>
          <p>
            Google Photos is built around pictures. It reads dates, faces and places, builds albums, and shows your
            library as a scrolling timeline. It accepts photo and video formats, not arbitrary files, and it can store a
            reduced copy if you choose a smaller quality setting.
          </p>
          <p>
            Dropbox is built around files and folders. It doesn&apos;t care whether a file is a CR3, a PSD, a ZIP or a
            Lightroom catalog; it stores the bytes you upload and syncs the same folder across your computers. It
            previews many image types, but it isn&apos;t a photo organizer.
          </p>
          <ComparisonTable
            caption="Dropbox vs Google Photos at a glance"
            columns={["", "Google Photos", "Dropbox"]}
            rows={[
              ["What it is", "Photo and video library", "File storage and sync"],
              ["Free storage", "15 GB, shared with Gmail and Drive", "2 GB (Basic)"],
              ["2 TB personal plan", "$9.99/mo (Google AI Plus)", "Plus, 2 TB for one person"],
              ["Stores files unchanged", "In Original quality only", <Yes key="d1">Always</Yes>],
              ["RAW files", "\"Most RAW files\", by camera model", <Yes key="d2">Any file; previews for many RAW types</Yes>],
              ["Size limits", "Photos 200 MB or 200 MP; videos 10 GB", "Upload size not the issue; previews to 200 MB or 50 MP"],
              ["Folders and catalogs", <No key="g1">Albums only</No>, <Yes key="d3" />],
              ["Link passwords, expiry, download blocking", <No key="g2" />, "Essentials, Standard and higher"],
              ["Client approvals or payments", <No key="g3" />, <No key="d4" />],
            ]}
            note="Sources: Google One plans, Google Photos Help, Dropbox plans and Dropbox Help, linked in the sections below. Checked December 16, 2026."
          />
          <p>
            Both products sit on top of a larger account. Google Photos uses your Google storage, the same pool as Gmail
            and Drive. Dropbox storage covers everything in your Dropbox.
          </p>
        </>
      ),
    },
    {
      id: "cost",
      title: "How much do Dropbox and Google Photos cost?",
      tocLabel: "Plans and prices",
      body: () => (
        <>
          <p>
            Google Photos doesn&apos;t have its own plan. You buy Google storage through Google One, and Photos, Drive
            and Gmail share it. Google says every account gets up to 15 GB free, and its plans page lists Basic with 100
            GB for $1.99 a month, Google AI Plus with 2 TB for $9.99 a month, and Google AI Pro with 5 TB for $19.99 a
            month, with annual billing saving up to 16% (
            <Ext href="https://one.google.com/about/plans">Google One plans</Ext>).
          </p>
          <p>
            Dropbox&apos;s plans page lists Basic free with 2 GB, Plus with 2 TB for one person, Standard from 3 TB for a
            team, and Advanced from 15 TB for three or more people (
            <Ext href="https://www.dropbox.com/plans">Dropbox plans</Ext>). When we checked, the page showed a
            promotion: Plus at $9.99 struck through to $7.99 a month, and Standard at $15 struck through to $12 per user,
            with the fine print saying the shown price is the annual price spread over 15 months. Check the current price
            at checkout.
          </p>
          <ComparisonTable
            caption="Storage plans for photographers, official list prices"
            columns={["Storage", "Google (Google One)", "Dropbox"]}
            rows={[
              ["Free", "15 GB", "2 GB"],
              ["About 100 GB", "$1.99/mo (Basic)", "No plan at this size"],
              ["2 TB", "$9.99/mo (Google AI Plus)", "Plus: $9.99/mo list, promotion shown at $7.99"],
              ["3 TB and up, teams", "5 TB $19.99/mo (Google AI Pro)", "Standard from 3 TB, $15/user/mo list; Advanced from 15 TB, $24/user/mo list"],
            ]}
            note="Google One prices shown monthly; Google says annual billing saves up to 16%. Dropbox shows promotional prices on its plans page; list prices are the struck-through figures. Checked December 16, 2026."
          />
          <p>
            For a solo photographer, 2 TB costs about the same either way. Google&apos;s plans bundle AI features, and
            Dropbox&apos;s team plans add the sharing controls covered below.
          </p>
        </>
      ),
    },
    {
      id: "compression",
      title: "Does Google Photos compress your photos?",
      tocLabel: "Compression",
      body: () => (
        <>
          <p>
            Only if you let it. Google Photos has two main backup settings (
            <Ext href="https://support.google.com/photos/answer/6220791">Google Photos backup quality</Ext>):
          </p>
          <ul>
            <li>
              <strong>Original quality</strong> stores photos and videos at the resolution you shot them, with no change
              in quality. Google recommends it for photos over 16 MP and videos over 1080p.
            </li>
            <li>
              <strong>Storage saver</strong> compresses photos and resizes anything over 16 MP down to 16 MP, and
              resizes video above 1080p to 1080p. Photos may also be converted to another format, such as JPG.
            </li>
          </ul>
          <p>
            Both settings count against your Google storage. Only items backed up in the old High quality setting before
            June 1, 2021 are exempt. Storage saver no longer saves you space for free, so a photographer should leave
            Original quality on.
          </p>
          <Callout tone="warning" title="Check this on every device">
            <p>
              The quality setting is per backup source. A phone set to Storage saver will quietly shrink the 48 MP
              photos and 4K clips it uploads, even if your computer uploads in Original quality.
            </p>
          </Callout>
          <p>
            Dropbox has no quality setting. It stores the file you upload, byte for byte, and syncs that same file to
            your other devices. A 45 MP JPEG comes back as a 45 MP JPEG.
          </p>
        </>
      ),
    },
    {
      id: "raw-files",
      title: "Can Google Photos and Dropbox store RAW files?",
      tocLabel: "RAW files",
      body: () => (
        <>
          <p>
            A <SiteLink href="/glossary#raw-file">RAW file</SiteLink> is the unprocessed sensor data from your camera,
            in formats such as CR3, NEF, ARW and DNG. Here the two products differ most.
          </p>
          <h3>Google Photos: most RAW files, with limits</h3>
          <p>
            Google&apos;s help center lists supported photo types as JPG, HEIC, HEIF, PNG, WebP, GIF, AVIF &quot;and
            most RAW files&quot;, with supported cameras from Canon, Fuji, Nikon, Olympus, Panasonic and Sony, and most
            DNG formats. Photos can be up to 200 MB or 200 MP, and videos up to 10 GB (
            <Ext href="https://support.google.com/photos/answer/6193313?hl=en&co=GENIE.Platform%3DDesktop">
              Google Photos upload help
            </Ext>
            ). A file from a camera that isn&apos;t on the list may not upload.
          </p>
          <p>
            Google Photos also can&apos;t hold sidecar XMP files, Lightroom catalogs, PSDs or project folders, so it
            can&apos;t back up an editing workflow, only images.
          </p>
          <h3>Dropbox: any file, and previews for many RAW types</h3>
          <p>
            Dropbox stores any file type. Its preview list for images includes ARW, CR2, DNG, NEF, NRW, ORF, PEF, RAF,
            RW2 and others, each up to 200 MB or 50 megapixels. CR3 wasn&apos;t on the preview list when we checked, so
            you can store Canon CR3 files but may need to download them to look at them (
            <Ext href="https://help.dropbox.com/view-edit/file-types-that-preview">Dropbox file previews</Ext>).
          </p>
          <p>
            For a photographer, that settles it: if your archive includes RAW files, edited masters and catalogs in
            folders by client or address, Dropbox holds it as-is. Google Photos is a viewing library for finished JPEGs.
          </p>
        </>
      ),
    },
    {
      id: "video",
      title: "Google Photos vs Dropbox for video files",
      tocLabel: "Video files",
      body: () => (
        <>
          <p>
            If you shoot drone or listing video, file size changes the answer quickly. A few minutes of 4K drone footage
            at a high bitrate runs into gigabytes, and an edited ProRes master can be far larger.
          </p>
          <ul>
            <li>
              <strong>Google Photos</strong> accepts videos up to 10 GB each. In Storage saver, anything above 1080p is
              resized to 1080p, so a 4K clip backed up from a phone on that setting is no longer 4K. In Original quality,
              4K stays 4K. Photos plays video well in a browser and on a phone, which makes it handy for showing a clip.
            </li>
            <li>
              <strong>Dropbox</strong> stores the video file unchanged, whatever its size or codec, inside your folder
              structure next to the project&apos;s photos. <BlogLink slug="how-to-send-large-video-files-to-clients">Sending it is a different question</BlogLink>: the plans page lists
              transfers up to 50 GB on Plus and 100 GB on Standard and Advanced. For client review, Dropbox sells Replay
              as an add-on for time-stamped feedback and approvals.
            </li>
          </ul>
          <p>
            Neither is a review tool on its own plans. If clients need to comment on a cut before you deliver it, see
            our guide on{" "}
            <BlogLink slug="how-to-share-videos-with-clients">how to share videos with clients</BlogLink>, which covers
            review links, versions and approvals.
          </p>
        </>
      ),
    },
    {
      id: "backups",
      title: "Which is better for backing up a photography business?",
      tocLabel: "Backups",
      body: () => (
        <>
          <p>
            Both are good off-site copies, but they back up in different ways.
          </p>
          <ul>
            <li>
              <strong>From your phone:</strong> Google Photos backs up the camera roll automatically, and that is what
              it is best at. Dropbox can also upload phone photos.
            </li>
            <li>
              <strong>From your computer:</strong> Google&apos;s help center says Google Drive for desktop ended support
              for Google Photos backup on August 10, 2026, so folders on your computer no longer flow into Photos
              automatically (
              <Ext href="https://support.google.com/photos/answer/6193313?hl=en&co=GENIE.Platform%3DDesktop">
                Google Photos backup help
              </Ext>
              ). Dropbox&apos;s desktop app syncs whatever folders you put in your Dropbox.
            </li>
            <li>
              <strong>Folder structure:</strong> Dropbox keeps your <code>Clients/2026/123 Gulf Shore Dr/</code>{" "}
              structure. Google Photos flattens files into a timeline and albums.
            </li>
          </ul>
          <Callout tone="note" title="Sync is not the same as backup">
            <p>
              A synced folder copies deletions and mistakes as faithfully as it copies files. Keep at least one copy that
              isn&apos;t synced, such as an external drive you update after each job, alongside your cloud storage.
            </p>
          </Callout>
          <p>
            A common setup: Google Photos for your phone and personal pictures, Dropbox (or a local drive plus a cloud
            copy) for client RAW files and finals.
          </p>
        </>
      ),
    },
    {
      id: "sharing",
      title: "Google Photos vs Dropbox for sharing photos with clients",
      tocLabel: "Sharing with clients",
      body: () => (
        <>
          <h3>Google Photos: albums and links</h3>
          <p>
            Google Photos shares by link or by album. Google&apos;s help center says anyone with a shared link can view
            the photos, and anyone with access to a shared album can view and add to it (
            <Ext href="https://support.google.com/photos/answer/6131416?hl=en&co=GENIE.Platform%3DDesktop">
              Google Photos sharing help
            </Ext>
            ). Albums look good on a phone and are fine for a family session preview. For client work, the problems are
            the Google look, the chance of clients adding their own pictures to your album, and no password or expiry.
          </p>
          <h3>Dropbox: links to files and folders</h3>
          <p>
            A Dropbox link lets anyone preview files without an account. Passwords, expiration dates and blocking
            downloads are listed for Essentials, Standard, Advanced and higher plans, not Plus (
            <Ext href="https://help.dropbox.com/share/set-link-permissions">Dropbox link settings</Ext>). The plans
            page lists file transfers up to 50 GB on Plus and 100 GB on Standard and Advanced, and branded sharing on
            Standard and Advanced.
          </p>
          <h3>What clients actually notice</h3>
          <ul>
            <li>
              <strong>Whose brand they see.</strong> Both show the vendor&apos;s interface first. A client opening your
              link sees Google or Dropbox, not your business.
            </li>
            <li>
              <strong>How they download.</strong> A Dropbox folder downloads as a ZIP of what is in it. A real estate
              agent may want <BlogLink slug="mls-photo-size-requirements">MLS-size files</BlogLink> and full-size files, which means two folders you prepared.
            </li>
            <li>
              <strong>How long the link works.</strong> A shared Google Photos link or Dropbox folder link keeps working
              until you remove it, which is good for agents who come back for a relist. It also means an old link can
              keep circulating; only Dropbox&apos;s higher plans let you set an expiration date.
            </li>
            <li>
              <strong>What happens next.</strong> Neither records an approval, and neither knows whether the invoice is
              paid. If a client <BlogLink slug="get-paid-before-delivering-real-estate-photos">downloads everything before paying</BlogLink>, the link has already done its job for them.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "third-option",
      title: "Is there a better option for client delivery?",
      tocLabel: "A third option",
      body: () => (
        <>
          <p>
            For storage, Dropbox or Google is fine. For handing work to clients, dedicated delivery tools do things
            neither can, and they fall into two groups.
          </p>
          <ul>
            <li>
              <strong>Client gallery platforms</strong> such as Picdrop and Pic-Time, built for portrait, wedding and
              event work: favorites, proofing and print sales. We compare them in{" "}
              <BlogLink slug="dropbox-vs-picdrop-vs-pic-time">Dropbox vs Picdrop vs Pic-Time</BlogLink>.
            </li>
            <li>
              <strong>Client portals for real estate and commercial work,</strong> where the job is <BlogLink slug="fastest-way-to-deliver-real-estate-photos">fast delivery</BlogLink> in the
              sizes the client needs, approvals and getting paid. That is what{" "}
              <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink> like
              ShootPortal (our product) does.
            </li>
          </ul>
          <ProductCallout title="Deliver listing photos in MLS and full size from one branded link">
            <p>
              Keep Dropbox or Google as your archive. In ShootPortal, clients open a branded portal with no account,
              download full-size, MLS-size (2048px) or a ZIP, approve each deliverable, and leave time-stamped notes on
              video. Downloads can stay locked until the balance is paid. There&apos;s no print store, so portrait and
              wedding photographers will want a gallery platform instead.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screens (demo data): the business side of a project (left) and the client's finished gallery with Download All on a phone (right).">
            <TwoSidedScreens business="project-media" client="phone-portal-finished" />
          </Figure>
        </>
      ),
    },
    {
      id: "which-to-choose",
      title: "Dropbox vs Google Photos: which should you choose?",
      tocLabel: "Which to choose",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "You shoot on a phone and want an organized library",
                pick: "Google Photos",
                why: "Automatic phone backup, search and albums. Keep Original quality on.",
              },
              {
                who: "You shoot RAW and edit in Lightroom or Capture One",
                pick: "Dropbox",
                why: "Stores RAW files, catalogs and folders as-is and syncs them between computers.",
              },
              {
                who: "You need link passwords and expiry for clients",
                pick: "Dropbox Standard or higher",
                why: "Plus and Google Photos don't offer them.",
              },
              {
                who: "You deliver to agents or commercial clients",
                pick: "Either for storage, plus a delivery tool",
                why: "Branding, approvals and payment happen outside both.",
              },
            ]}
          />
          <p>
            Many photographers end up with both: Google Photos because it came with the phone, and Dropbox because the
            business outgrew it. That&apos;s fine, as long as client files have one clear home and one clear way out.
          </p>
          <p>
            A simple rule that works for most small studios: RAW files and edited masters live in Dropbox (or on a
            local drive with a cloud copy), organized by client and address. Phone snaps and personal photos live in
            Google Photos. Finished client work goes out through a delivery link built for clients, not through either
            storage app.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is Google Photos or Dropbox better for photographers?",
      answerText:
        "Dropbox, for business files. It stores any file type unchanged, including RAW files and catalogs, in folders you control. Google Photos is better as a browsable library for phone photos and finished JPEGs. Both list 2 TB for around $9.99 a month.",
      answer: (
        <p>
          Dropbox, for business files. It stores any file type unchanged, including RAW files and catalogs, in folders
          you control. Google Photos is better as a browsable library for phone photos and finished JPEGs. Both list 2 TB
          for around $9.99 a month.
        </p>
      ),
    },
    {
      question: "Does Google Photos reduce photo quality?",
      answerText:
        "Only in Storage saver, which compresses photos, resizes anything over 16 MP to 16 MP and resizes video above 1080p to 1080p. Original quality keeps files at full resolution. Both settings count against your Google storage.",
      answer: (
        <p>
          Only in Storage saver, which compresses photos, resizes anything over 16 MP to 16 MP and resizes video above
          1080p to 1080p. Original quality keeps files at full resolution. Both settings count against your Google
          storage.
        </p>
      ),
    },
    {
      question: "Can Google Photos back up RAW files?",
      answerText:
        "Most of them. Google lists most RAW files from Canon, Fuji, Nikon, Olympus, Panasonic and Sony cameras, and most DNG files, up to 200 MB or 200 MP per photo. It can't store sidecar files, catalogs or folders.",
      answer: (
        <p>
          Most of them. Google lists most RAW files from Canon, Fuji, Nikon, Olympus, Panasonic and Sony cameras, and
          most DNG files, up to 200 MB or 200 MP per photo. It can&apos;t store sidecar files, catalogs or folders.
        </p>
      ),
    },
    {
      question: "Does Google Photos storage count toward Google Drive storage?",
      answerText:
        "Yes. Google Photos, Drive and Gmail share the same Google storage: up to 15 GB free, or a Google One plan such as 100 GB for $1.99 a month or 2 TB for $9.99 a month.",
      answer: (
        <p>
          Yes. Google Photos, Drive and Gmail share the same Google storage: up to 15 GB free, or a Google One plan such
          as 100 GB for $1.99 a month or 2 TB for $9.99 a month.
        </p>
      ),
    },
    {
      question: "Can Dropbox preview Canon CR3 files?",
      answerText:
        "Dropbox stores CR3 files like any other file, but CR3 wasn't on Dropbox's image preview list when we checked in December 2026. Its list includes CR2, NEF, ARW, DNG, RAF and other RAW types up to 200 MB or 50 megapixels. Unlisted types can be opened by downloading them.",
      answer: (
        <p>
          Dropbox stores CR3 files like any other file, but CR3 wasn&apos;t on Dropbox&apos;s image preview list when we
          checked in December 2026. Its list includes CR2, NEF, ARW, DNG, RAF and other RAW types up to 200 MB or 50
          megapixels. Unlisted types can be opened by downloading them.
        </p>
      ),
    },
    {
      question: "Should I deliver client photos with Google Photos?",
      answerText:
        "It works for a quick casual share, but it isn't built for client delivery. Anyone with the link can view, shared albums let people add photos, and there's no password, expiry, branding, approval or payment step.",
      answer: (
        <p>
          It works for a quick casual share, but it isn&apos;t built for client delivery. Anyone with the link can view,
          shared albums let people add photos, and there&apos;s no password, expiry, branding, approval or payment step.
        </p>
      ),
    },
  ],
  related: ["google-drive-vs-dropbox-photo-delivery", "dropbox-vs-picdrop-vs-pic-time", "best-photo-video-delivery-platforms"],
  cta: {
    title: "Keep your storage. Deliver the photos from a branded link.",
    body: "Send clients full-size, MLS-size and ZIP downloads from your own portal, with approvals and downloads that can wait for payment.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how delivery works",
  },
};
