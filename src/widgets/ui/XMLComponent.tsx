import styles  from './XMLComponent.module.scss';
import XMLViewer from "react-xml-viewer";

const xml = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/">
<soapenv:Header>
<wsse:Security xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd" soapenv:actor="Responder">
<ds:Signature xmlns:ds="http://www.w3.org/2000/09/xmldsig#">
<ds:SignedInfo xmlns:ds="http://www.w3.org/2000/09/xmldsig#">
<ds:CanonicalizationMethod Algorithm="http://www.w3.org/2001/10/xml-exc-c14n#"/>
<ds:SignatureMethod Algorithm="http://www.w3.org/2001/04/xmldsig-more#gostr34102001-gostr3411"/>
<ds:Reference URI="#body">
<ds:Transforms>
<ds:Transform Algorithm="http://www.w3.org/2001/10/xml-exc-c14n#"/>
</ds:Transforms>
<ds:DigestMethod Algorithm="http://www.w3.org/2001/04/xmldsig-more#gostr3411"/>
<ds:DigestValue>4kBUs8HXKJT3L2i87GayK3FzbcfAQXS/yyvvRJBtXZ0=</ds:DigestValue>
</ds:Reference>
</ds:SignedInfo>
<ds:SignatureValue>S0ii1FFNMWQRUo6kq+HrjTWsuARpBsogIjppQ8ekGjhF/f9f90WadZtWSQOIZRgy/j2HJTXNpk31CAqp4/W8sA==</ds:SignatureValue>
<ds:KeyInfo>
<wsse:SecurityTokenReference>
<wsse:Reference URI="#CertId" ValueType="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-x509-token-profile-1.0#X509v3"/>
</wsse:SecurityTokenReference>
</ds:KeyInfo>
</ds:Signature>
<wsse:BinarySecurityToken xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd" EncodingType="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-soap-message-security-1.0#Base64Binary" ValueType="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-x509-token-profile-1.0#X509v3" wsu:Id="CertId">MIIDiTCCAzigAwIBAgIKTPmIwgACAAJ1LjAIBgYqhQMCAgMwZTEgMB4GCSqGSIb3DQEJARYRaW5mb0BjcnlwdG9wcm8ucnUxCzAJBgNVBAYTAlJVMRMwEQYDVQQKEwpDUllQVE8tUFJPMR8wHQYDVQQDExZUZXN0IENlbnRlciBDUllQVE8tUFJPMB4XDTEyMDgyOTE0MDEwMFoXDTEzMTEyOTE0MTEwMFowgZoxJTAjBgkqhkiG9w0BCQEWFnByb2xlZXZfZHNAZGlyZWN0dW0ucnUxJDAiBgNVBAMMG0RJUkVDVFVNQ2x1YlRlc3RDZXJ0aWZpY2F0ZTEMMAoGA1UECwwDT1JEMREwDwYDVQQKDAhESVJFQ1RVTTEQMA4GA1UEBwwHSXpoZXZzazELMAkGA1UECAwCVVIxCzAJBgNVBAYTAlJVMGMwHAYGKoUDAgITMBIGByqFAwICJAAGByqFAwICHgEDQwAEQB4T64HzLCunQz7UZZMuGrbhlL2tIMT1rXYtyHpp2TcOT5wgBqV/16XMFGGe0C/8jLipLReDhXv9te/UkNff6bqjggGQMIIBjDAOBgNVHQ8BAf8EBAMCBPAwEwYDVR0lBAwwCgYIKwYBBQUHAwIwHQYDVR0OBBYEFK2Qd3RziuENTTNmVX9Z3FyxhQ/HMB8GA1UdIwQYMBaAFG2PXgXZX6yRF5QelZoFMDg3ehAqMFUGA1UdHwROMEwwSqBIoEaGRGh0dHA6Ly93d3cuY3J5cHRvcHJvLnJ1L2NlcnRlbnJvbGwvVGVzdCUyMENlbnRlciUyMENSWVBUTy1QUk8oMikuY3JsMIGgBggrBgEFBQcBAQSBkzCBkDAzBggrBgEFBQcwAYYnaHR0cDovL3d3dy5jcnlwdG9wcm8ucnUvb2NzcG5jL29jc3Auc3JmMFkGCCsGAQUFBzAChk1odHRwOi8vd3d3LmNyeXB0b3Byby5ydS9jZXJ0ZW5yb2xsL3BraS1zaXRlX1Rlc3QlMjBDZW50ZXIlMjBDUllQVE8tUFJPKDIpLmNydDArBgNVHRAEJDAigA8yMDEyMDgyOTE0MDEwMFqBDzIwMTMxMTI5MTQwMTAwWjAIBgYqhQMCAgMDQQCUmLFP6URi5YyfzNovdlJOWButEHhcIkfiUsfErHCXYve2T079PqUi5OiWaoIftpEbMwU75vKJANkWa9fraI1V</wsse:BinarySecurityToken>
</wsse:Security>
</soapenv:Header>
<soapenv:Body xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd" wsu:Id="body">
<userns:UserData xmlns:userns="UserNamespaceValue">UserData</userns:UserData>
</soapenv:Body>
</soapenv:Envelope>`;

export const XMLComponent = () => {
    return(
        <div className={styles.container}>
            <XMLViewer xml={xml} collapsible showLineNumbers/>
        </div>
    )
}