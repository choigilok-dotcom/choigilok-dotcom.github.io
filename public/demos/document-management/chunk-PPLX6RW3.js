function t(n){if(typeof n!="object"||n===null)return null;let r=n.error;if(typeof r!="object"||r===null)return null;let e=r.message;return typeof e=="string"?e:null}export{t as a};
