// Universal proxy PAC file
// Replace the PROXY_HOST and PROXY_PORT values with your proxy server(s).
// Example usage in return line: "PROXY proxy.example.com:8080; PROXY backup.example.com:8080; DIRECT"
// This PAC:
// - Bypasses local addresses and common private IP ranges
// - Sends everything else to proxy1, then proxy2 as fallback, then DIRECT
// - Has optional SOCKS entry commented out

var PROXY1 = "PROXY proxy.example.com:8080";
var PROXY2 = "PROXY backup.example.com:8080";
// var SOCKS1 = "SOCKS5 socks.example.com:1080"; // uncomment if you need SOCKS

function isPrivateIP(host) {
    // quick check for common private network ranges and localhost
    if (isPlainHostName(host)) return true;
    if (host == "localhost") return true;
    if (shExpMatch(host, "127.*")) return true;
    if (shExpMatch(host, "10.*")) return true;
    if (shExpMatch(host, "192.168.*")) return true;
    if (shExpMatch(host, "172.16.*") || shExpMatch(host, "172.17.*") || shExpMatch(host, "172.18.*") || shExpMatch(host, "172.19.*") ||
        shExpMatch(host, "172.20.*") || shExpMatch(host, "172.21.*") || shExpMatch(host, "172.22.*") || shExpMatch(host, "172.23.*") ||
        shExpMatch(host, "172.24.*") || shExpMatch(host, "172.25.*") || shExpMatch(host, "172.26.*") || shExpMatch(host, "172.27.*") ||
        shExpMatch(host, "172.28.*") || shExpMatch(host, "172.29.*") || shExpMatch(host, "172.30.*") || shExpMatch(host, "172.31.*")) return true;
    return false;
}

function FindProxyForURL(url, host) {
    // Bypass local hosts and private IP ranges
    if (isPrivateIP(host)) return "DIRECT";
    // Bypass common local domains
    if (dnsDomainIs(host, ".local") || dnsDomainIs(host, ".lan")) return "DIRECT";

    // Bypass known safe sites (add/remove as needed)
    var directList = [
        "example.com",
        "example.org"
    ];
    for (var i = 0; i < directList.length; i++) {
        if (dnsDomainIs(host, directList[i])) return "DIRECT";
    }

    // If you want certain sites to go through a specific proxy, add rules here:
    // if (shExpMatch(host, "*.sensitive-domain.com")) return PROXY2;

    // Default: use proxy1, then proxy2 as fallback, then DIRECT
    return PROXY1 + "; " + PROXY2 + "; DIRECT";
}
