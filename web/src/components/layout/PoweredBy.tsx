import * as Conf from "@/Conf";

/**
 * The default footer is empty: the Casdoor wordmark was removed for this deployment.
 * A deployment can still set a custom footer through `Conf.CustomFooter` or an
 * organization's `footerHtml`. `dark` is for a footer on a dark backdrop.
 */
export function PoweredBy({dark = false}: {dark?: boolean}) {
  void dark;

  if (Conf.CustomFooter !== null) {
    return <>{Conf.CustomFooter}</>;
  }

  return null;
}
