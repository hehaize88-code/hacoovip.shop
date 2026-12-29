const bingVerification=''
const googleVerification=''
const measurement=''
const productionTags=(googleVerification?'<meta name="google-site-verification" content="'+googleVerification+'">':'')+(bingVerification?'<meta name="msvalidate.01" content="'+bingVerification+'">':'')+(measurement?'<script async src="https://www.googletagmanager.com/gtag/js?id='+measurement+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+measurement+'");</script>':'')
