import{j as a,r as g,d as ae}from"./iframe-SJQ6Y9Dh.js";import{P as oe,T as ie,a as ne}from"./index-BlCCRC-g.js";import{B as L,I as q,L as se}from"./index-BGTSn0nv.js";import{e as le,f as de,g as W}from"./index-CtzlxxUk.js";import{i as B,q as _,t as ce,C as ue,u as pe,v as fe,w as me}from"./index-B2OizG19.js";import{T as ge}from"./index-DGGnBggS.js";import{G as D,B as V}from"./index-rKZfAc4l.js";import{F as ve}from"./index-BK0sDuFW.js";import{u as he,C as ye}from"./index.esm-BWM2lk71.js";import{T as K}from"./index-D7XTPNLn.js";import{s as x}from"./styled-B0GV7rzD.js";import{C as Se}from"./Container-CdeZXidD.js";import{u as xe,I as Ie,M as Ae}from"./Img-Dp7tg12-.js";import{i as be}from"./index-CY8VLdQ2.js";import{D as Ee,a as Pe,d as De,b as G}from"./index-ChyTDfx1.js";import{q as N}from"./index-n5iAjpvj.js";import{i as Fe}from"./index-MVgG_W0q.js";import{C as k}from"./index-BHzWDCOO.js";import{T as Te}from"./index-CaW4lf74.js";import{L as Ce}from"./Link-eMy2fG2t.js";var Le=g.createContext(null),we=()=>{},je=e=>{const r=g.useContext(Le);if(r===null)throw new Error("useFavorites must be used within a FavoritesProvider");const{favorites:t,queryStatus:o,mutationStatus:i,lastClickedFavoriteId:d,deleteFavorite:s,addFavorite:c}=r,l=d===e,u=g.useMemo(()=>!!t?.find(m=>m.id===e),[t,e]),f=()=>u?s(e):c(e),y=o==="loading"||o==="idle"||i==="loading";let v="initLoading";return o==="loading"&&(v="initLoading"),o==="reloading"&&(v="reloading"),i==="loading"&&(v="reloading"),(o==="error"||i==="error")&&(v="error"),o==="success"&&(i==="success"||i==="idle")&&(v="success"),{isFavorited:u,status:v,isLastClickedFavorite:l,toggleFavorite:y?we:f}},_e={spinner:a.jsx(k,{"aria-hidden":!0,size:"small",loadingCaption:!1}),unknownDisabledHeart:a.jsx(_,{"aria-hidden":!0,color:"disabled"}),favoritedDisabledHeart:a.jsx(_,{"aria-hidden":!0,color:"error",opacity:"0.6"}),unfavoritedDisabledHeart:a.jsx(B,{"aria-hidden":!0,color:"disabled",opacity:"0.6"}),favoritedHeart:a.jsx(_,{"aria-hidden":!0,color:"error"}),unfavoritedHeart:a.jsx(B,{"aria-hidden":!0,color:"secondary"})},M="2.5rem",Me=x("div",{name:"AvFavoriteHeart",slot:"Root",shouldForwardProp:e=>e!=="customSize"})(({customSize:e})=>({height:e,width:e})),H=x("input",{name:"AvFavoriteHeart",slot:"input",shouldForwardProp:e=>e!=="customSize"})(({customSize:e})=>({height:e,width:e,minHeight:e,minWidth:e})),Oe=(e=M)=>{const r=e.match(/^(\d*\.?\d+)(px|rem)$/);if(!r)throw new Error("Invalid size format. Must be in 'px' or 'rem'.");const[,t,o]=r;return`${Number.parseFloat(t)/2}${o}`},ke=x("div",{name:"AvFavoriteHeart",slot:"icon",shouldForwardProp:e=>e!=="customSize"})(({customSize:e})=>({fontSize:Oe(e)})),Re=e=>{const r=e.match(/^(\d*\.?\d+)(px|rem)$/);if(!r)return!1;const[,t,o]=r,i=Number.parseFloat(t);return o==="rem"&&i>=1.5||o==="px"&&i>=24},$e=({id:e,name:r,onChange:t,onMouseDown:o,disabled:i=!1,customSize:d=M})=>{const{isFavorited:s,isLastClickedFavorite:c,status:l,toggleFavorite:u}=je(e),f=S=>{t?.(s,S),u()},y=S=>{(S.code==="Enter"||S.key==="Enter")&&(t?.(s,S),u())},v=l==="initLoading"?"unknownDisabledHeart":l==="reloading"?c?"spinner":s?"favoritedDisabledHeart":"unfavoritedDisabledHeart":i?s?"favoritedDisabledHeart":"unfavoritedDisabledHeart":s?"favoritedHeart":"unfavoritedHeart",I=i||!c&&(l==="initLoading"||l==="reloading")?"not-allowed":void 0,m=`${s?"Remove from":"Add to"} My Favorites`,h={onKeyDown:y,type:"checkbox","aria-label":`Favorite ${r}`,id:`av-favorite-heart-${e}`,disabled:i,checked:s,onChange:f,onMouseDown:o,style:{cursor:I}},p=Re(d)?d:M;return a.jsxs(Me,{customSize:p,children:[a.jsx(ke,{customSize:p,children:_e[v]}),a.jsx("span",{style:{position:"absolute",width:"1px",height:"1px",padding:0,margin:"-1px",overflow:"hidden",clip:"rect(0,0,0,0)",whiteSpace:"nowrap",border:0},"aria-live":c&&(l==="reloading"||l==="error")?"polite":"off",children:c&&l==="reloading"?"Loading...":c&&l==="error"?"An error has occurred. Please try again.":""}),i?a.jsx(H,{customSize:p,...h}):a.jsx(Te,{title:m,placement:"top",children:a.jsx(H,{customSize:p,...h})})]})},Be=x(ie,{name:"AvFeedbackContainer",slot:"SmileButtons"})({}),Ne=x(D,{name:"AvFeedbackContainer",slot:"FormActions"})({}),He=({disabled:e,Icon:r,label:t,value:o,...i})=>a.jsx("div",{children:a.jsx(ne,{component:q,disableRipple:!0,title:t,"aria-label":o,value:o,...i,disabled:e,size:"large",children:a.jsx(r,{})})}),ze=({additionalAnalytics:e,analytics:r,appName:t,handleClose:o,loading:i,sent:d,setLoading:s,setSent:c})=>{const{control:l,formState:{errors:u},handleSubmit:f,register:y,setValue:v,watch:I}=he(),m=async({smileField:A,...E})=>{s(!0);try{const P=await de.getCurrentRegion();await r.info({surveyId:`${t.replaceAll(/\s/g,"_")}_Smile_Survey`,smileLocation:`${t}`,smile:`icon-${A}`,url:window.location.href,region:P.data.regions[0]&&P.data.regions[0].id,userAgent:window.navigator.userAgent,submitTime:new Date,...E,...e?{additionalData:{...e}}:{}}),c(!0),s(!1)}catch{c(!1),s(!1)}};g.useEffect(()=>{d&&setTimeout(()=>{o()},2e3)},[d]);const h=[{Icon:pe,label:"What do you like?",value:"smile"},{Icon:fe,label:"What would you improve?",value:"meh"},{Icon:me,label:"What don't you like?",value:"frown"}],p=I("smileField"),S=()=>h.find(E=>E.value===p)?.label||"What would you improve?";return d?null:a.jsxs(D,{component:"form",container:!0,sx:{justifyContent:"center"},onSubmit:f(m),"aria-label":"Feedback Form","aria-describedby":"feedback-form-header",children:[a.jsx(ye,{control:l,name:"smileField",render:({field:A})=>a.jsx(Be,{children:h.map((E,P)=>a.jsx(He,{autoFocus:P===0,disabled:i,...E},E.value)),...A,"aria-labelledby":"feedback-form-header",onChange:(E,P)=>{v(A.name,P)},size:"medium",exclusive:!0})}),a.jsx(ge,{...y("feedback",{required:"This field is required",maxLength:{value:200,message:"This field must not exceed 200 characters"}}),fullWidth:!0,multiline:!0,minRows:3,maxRows:3,label:S(),InputLabelProps:{component:ve,required:!0},inputProps:{"aria-required":"true"},helperText:u.feedback?.message||"Max 200 characters",error:!!u.feedback,disabled:i||!p}),a.jsxs(Ne,{container:!0,direction:"row",width:"100%",spacing:1,wrap:"wrap",children:[a.jsx(D,{sx:{flex:1,minWidth:"147px"},children:a.jsx(L,{color:"secondary",disabled:i,onClick:o,children:"Close"})}),a.jsx(D,{sx:{flex:1,minWidth:"147px"},children:a.jsx(se,{disabled:!p,loading:i,type:"submit",children:"Send Feedback"})})]})]})},Ue=x(D,{name:"AvFeedbackContainer",slot:"FeedbackHeaderContainer"})({}),Ye=({appName:e,handleClose:r,loading:t,sent:o})=>a.jsxs(Ue,{alignItems:"flex-start",container:!0,direction:"row",justifyContent:"space-between",flexWrap:"nowrap",id:"feedback-form-header",children:[a.jsx(D,{sx:{whiteSpace:"normal"},children:a.jsx(K,{component:"h2",variant:"h5",children:o?"Thank you for your feedback.":`Tell us what you think about ${e}`})}),a.jsx(D,{children:a.jsx(q,{disabled:t,title:"Close",onClick:r,size:"medium",children:a.jsx(ue,{fontSize:"xsmall"})})})]}),qe=x(Se,{name:"AvFeedbackContainer",slot:"root"})({}),We=x(L,{name:"AvFeedbackButton",slot:"root"})({}),Mr=({additionalAnalytics:e,analytics:r=le,appName:t,buttonVariant:o="secondary"})=>{const[i,d]=g.useState(null),[s,c]=g.useState(!1),[l,u]=g.useState(!1),f=I=>{d(I.currentTarget),c(!1)},y=()=>{d(null)},v=!!i;return a.jsxs(a.Fragment,{children:[a.jsx(We,{onClick:f,color:o,startIcon:a.jsx(ce,{}),children:"Feedback"}),a.jsx(oe,{anchorEl:i,anchorOrigin:{vertical:"bottom",horizontal:"right"},sx:{marginTop:"4px"},disableRestoreFocus:!0,onClose:y,open:v,transformOrigin:{vertical:"top",horizontal:"right"},children:a.jsxs(qe,{children:[a.jsx(Ye,{appName:t,handleClose:y,loading:l,sent:s}),a.jsx(ze,{additionalAnalytics:e,analytics:r,appName:t,handleClose:y,loading:l,sent:s,setLoading:u,setSent:c})]})})]})},Ve=e=>e.match(/(?:query|mutation|subscription)\s+([a-zA-Z_][a-zA-Z0-9_]*)/i)?.[1],Ke={SPACES:(e,{spaces:r,spacesByConfig:t,spacesByPayer:o})=>({previousSpacesMap:r,previousSpacesByConfigMap:t,previousSpacesByPayerMap:o,error:void 0,loading:!1}),ERROR:(e,{error:r})=>({...e,loading:!1,error:r}),LOADING:(e,{loading:r})=>({...e,loading:r!==void 0?r:!e.loading})},Ge=(e,r)=>{const{type:t}=r;return Ke[t](e,r)},Qe=async({query:e,clientId:r,variables:t,operationName:o})=>{const i={};r&&(i["X-Client-ID"]=r);const{data:{data:{configurationPagination:d}}}=await W.create({query:e,variables:{...t},operationName:o||Ve(e)||"PuiSpacesCmpAnonymousOperation"},{headers:{...i}}),{pageInfo:{currentPage:s,hasNextPage:c},items:l}=d;return{items:l,currentPage:s,hasNextPage:c}},O=async({query:e,clientId:r,variables:t,_spaces:o=[],operationName:i})=>{const{items:d,currentPage:s,hasNextPage:c}=await Qe({query:e,clientId:r,variables:t,operationName:i});if(o.push(...d),c){const l={...t,page:s+1};return O({query:e,clientId:r,variables:l,_spaces:o,operationName:i})}return o},Ze=`query PuiSpacesCmpConfigurationFindMany($ids: [String!], $payerIDs: [ID!], $types: [TypeEnum!], $page: Int) {
  configurationPagination(filter: { ids: $ids, payerIds: $payerIDs, types: $types }, page: $page) {
    pageInfo {
      hasNextPage
      currentPage
    }
    items {
      ... on Configuration {
        configurationId
        name
        shortName
        type
        activeDate
        isNew
        description
        payerIDs
        parentIDs
        meta
        metadataPairs {
          name
          value
        }
      }

      ... on Node {
        id
      }

      ... on Alert {
        link {
          text
          target
          url
        }
      }

      ... on Container {
        link {
          text
          target
          url
        }
        images {
          tile
          promotional
          logo
          billboard
        }
      }

      ... on PayerSpace {
        link {
          text
          target
          url
        }
        images {
          tile
          logo
          billboard
        }
        url
      }

      ... on Application {
        link {
          text
          target
          url
        }
      }

      ... on Resource {
        link {
          text
          target
          url
        }
      }

      ... on Navigation {
        icons {
          dashboard
          navigation
        }
        images {
          promotional
        }
      }

      ... on Learning {
        images {
          promotional
        }
      }

      ... on Proxy {
        url
      }

      ... on File {
        url
      }
    }
  }
}`,z=(e,r,t)=>{const[o,i]=e.split("?"),d=N.parse(i),s=t&&{[r]:t},c=N.stringify({...d,...s},{sort:(l,u)=>l.localeCompare(u)});return`${o}?${c}`},Je=(e="",r,t)=>e,Xe=e=>{if(e&&!e.startsWith("_")){if(e==="BODY")return"_self";if(e==="TAB")return"_blank"}return e||"_self"},er=e=>typeof e=="function",T={ALLOWED_TYPES:["APPLICATION","RESOURCE","NAVIGATION"],DISALLOWED_TYPES:["reporting","how_to_guide_dental_providers","my_account_profile","my_administrators"],KEYS:{VALUES:"myTopApps",LAST_UPDATED:"top-apps-updated"},UPDATE_EVENT:"av:topApps:updated"},rr=e=>{try{const r=window.localStorage.getItem(e);return r===null?null:JSON.parse(r)}catch{return null}},tr=(e,r)=>T.ALLOWED_TYPES.some(t=>t===r)&&!T.DISALLOWED_TYPES.some(t=>t===e),ar=e=>rr(`${T.KEYS.VALUES}-${e}`),or=async(e,r)=>{if(!(!e.configurationId||!e.type)&&tr(e.configurationId,e.type)){const t=ae(),o=await ar(r)||{};window.localStorage.setItem(`${T.KEYS.LAST_UPDATED}-${r}`,t.format());const i=o[e.configurationId]&&typeof o[e.configurationId].count=="number"?o[e.configurationId].count:0;o[e.configurationId]={...o?.[e.configurationId],count:i+1,lastUse:t.format()},window.localStorage.setItem(`${T.KEYS.VALUES}-${r}`,JSON.stringify(o)),Fe.send(T.UPDATE_EVENT)}},ir=`query disclaimerFindOne($id: ID!) {
  configurationFindOne(id: $id) {
    ... on Text {
      description
    }
  }
}`,nr=({disclaimerId:e})=>{const[r,t]=g.useState("");return g.useEffect(()=>{(async()=>{if(e){const i=await W.create({query:ir,variables:{id:e}});t(i.data.data.configurationFindOne.description)}})()},[e]),a.jsx(G,{children:r?a.jsx(Ae,{children:r}):a.jsx(k,{})})},sr=({spaceId:e,payerId:r,imageType:t="url",fallback:o,Loader:i=k,...d})=>{let s;e?s=Y(e):r&&(s=Y(r));const{loading:c}=X(),l=e||r||s?.[0].id||s?.[0].configurationId;let f={"images.logo":s?.[0]?.images?.logo,"images.tile":s?.[0]?.images?.tile,"images.billboard":s?.[0]?.images?.billboard,"images.promotional":s?.[0]?.images?.promotional,"images.promotionalHover":s?.[0]?.images?.promotionalHover,url:s?.[0]?.url}[t];return!f&&c?a.jsx(i,{id:`app-${l}-loading`}):(!f&&!c&&o&&(f=o),!f||!l?null:a.jsx(Ie,{id:d.id||`app-img-${l}`,src:f,alt:`Space ${t}`,loader:a.jsx(i,{id:`app-img-${l}-loading`}),...d}))},lr=({parentPayerSpaces:e,name:r,state:{selectedOption:t},setState:o})=>a.jsxs(G,{children:[a.jsx(K,{children:`Open ${r} as: ${t?t.name||t.id:""}`}),a.jsx(D,{direction:"row",children:e&&e.map(i=>a.jsx(V,{onClick:()=>o({selectedOption:i}),children:a.jsx(sr,{spaceId:i.configurationId,imageType:"images.tile"})},i.configurationId))})]}),dr=e=>e.spaceType!==void 0,cr=e=>e.selectedOption!==void 0,Q={isOpen:!1,modalOptions:void 0,modalState:{selectedOption:{id:"",name:""}},selectedModal:{}},ur=g.createContext(null),U={DISCLAIMER:{body:nr,buttonProps:()=>({children:"Accept"}),onSubmit:({link:e,id:r})=>{window.open(e.url?.[0]==="/"?z(e.url,"spaceId",r):e.url,e.target)}},MULTI_PAYER:{body:lr,buttonProps:({selectedOption:e})=>({children:"Continue",disabled:e===void 0}),onSubmit:({metadata:e,link:r,id:t,name:o},i,d)=>{if(e?.disclaimerId){d({type:"OPEN_DISCLAIMER_MODAL",disclaimerId:e.disclaimerId,link:r,id:t,name:o});return}const s=Xe(r.target);r.url&&window.open(be(r.url)?r.url:Je(z(r.url,"spaceId",i.selectedOption.id)),s)}}},C={RESET:()=>Q,OPEN_DISCLAIMER_MODAL:(e,r)=>({...e,isOpen:!0,selectedModal:U.DISCLAIMER,modalOptions:{...r,type:r.spaceType}}),OPEN_MULTI_PAYER_MODAL:(e,r)=>({...e,isOpen:!0,selectedModal:U.MULTI_PAYER,modalOptions:{...r,type:r.spaceType}}),UPDATE_MODAL_STATE:(e,r)=>({...e,modalState:r})},pr=(e,{type:r,...t})=>{if(r==="RESET")return C.RESET();if(dr(t)){if(r==="OPEN_MULTI_PAYER_MODAL")return C.OPEN_MULTI_PAYER_MODAL(e,t);if(r==="OPEN_DISCLAIMER_MODAL")return C.OPEN_DISCLAIMER_MODAL(e,t)}else if(cr(t)&&r==="UPDATE_MODAL_STATE")return C.UPDATE_MODAL_STATE(e,t);return e},fr=({children:e})=>{const[{selectedModal:r,modalOptions:t,modalState:o,isOpen:i},d]=g.useReducer(pr,Q),s=()=>d({type:"RESET"}),c=r?.buttonProps&&r?.buttonProps({...o,modalOptions:t}),l=r?.body;return a.jsxs(ur.Provider,{value:(u,f)=>d({type:`OPEN_${u}`,...f}),children:[a.jsxs(Ee,{open:i,children:[a.jsx(Pe,{id:"disclaimer-header",children:t?.title}),l&&a.jsx(l,{...t,setState:u=>d({type:"UPDATE_MODAL_STATE",...u}),state:o}),a.jsxs(De,{children:[a.jsx(L,{onClick:s,children:"Cancel"}),a.jsx(L,{color:"primary",...c,onClick:()=>{r?.onSubmit&&t&&o&&r.onSubmit(t,o,d),t&&or({configurationId:t.id,type:t.type,name:t.name,id:t.id},t.user),s()}})]})]}),e]})},Z={loading:!0},J=g.createContext(Z),X=()=>g.useContext(J),Or=({query:e=Ze,variables:r={types:["PAYERSPACE"]},operationName:t,clientId:o,children:i,payerIds:d,spaceIds:s,spaces:c})=>{const[{previousSpacesMap:l,previousSpacesByConfigMap:u,previousSpacesByPayerMap:f,loading:y,error:v},I]=g.useReducer(Ge,Z),m=new Map(l),h=new Map(u),p=new Map(f),S=new Set,A=new Set;if(c&&c.length>0){for(const n of c)if(n.id&&!m.has(n.id)&&m.set(n.id,n),n.configurationId&&!h.has(n.configurationId)&&h.set(n.configurationId,n),n.payerIDs)for(const b of n.payerIDs){const F=p.get(b);F?p.set(b,[...F,n]):p.set(b,[n])}}if(s&&s.length>0)for(const n of s)n&&typeof n=="string"&&n.trim()&&!(m.has(n)||h.has(n))&&S.add(n);if(d&&d.length>0)for(const n of d)n&&typeof n=="string"&&n.trim()&&!p.has(n)&&A.add(n);const E={...r,ids:[...S.keys()]},P={...r,payerIDs:[...A.keys()]},[{data:w,isFetching:ee,isError:R},{data:j,isFetching:re,isError:$}]=xe({queries:[{queryKey:["id",E],queryFn:()=>O({query:e,clientId:o,variables:E,operationName:t}),enabled:S.size>0},{queryKey:["id",P],queryFn:()=>O({query:e,clientId:o,variables:P,operationName:t}),enabled:A.size>0}]});g.useEffect(()=>{($||R)&&I({type:"ERROR",error:"Error fetching spaces.",loading:!1})},[$,R]),g.useEffect(()=>{if(I({type:"LOADING",loading:!0}),S.size===0&&A.size===0){I({type:"LOADING",loading:!1});return}if(w){for(const n of w)if(m.has(n.id)||m.set(n.id,n),h.has(n.configurationId)||h.set(n.configurationId,n),n.payerIDs)for(const b of n.payerIDs){const F=p.get(b);F?p.set(b,[...F,n]):p.set(b,[n])}}if(A.size>0&&j){for(const n of j)if(m.has(n.id)||m.set(n.id,n),h.has(n.configurationId)||h.set(n.configurationId,n),n.payerIDs)for(const b of n.payerIDs){const F=p.get(b);F?p.set(b,[...F,n]):p.set(b,[n])}}I({type:"SPACES",spaces:m,spacesByConfig:h,spacesByPayer:p,loading:!1})},[w,j,d,s]);const te=()=>{if(i)return er(i)?i({spaces:[m.values()],loading:y,error:v}):i};return a.jsx(J.Provider,{value:{spaces:m,spacesByConfig:h,spacesByPayer:p,loading:y||re||ee,error:v},children:a.jsx(fr,{children:te()})})},Y=(...e)=>{const{spaces:r,spacesByConfig:t,spacesByPayer:o}=X(),i=!e||e.length===0,d=e?.length===1&&e[0]===void 0;return i||d?(console.warn("You did not pass in an ID to find a space, returning all spaces."),r&&[...r.values()]):e.reduce((c,l)=>{const u=r?.get(l)||t?.get(l);if(u)return c.push(u),c;const f=o?.get(l);if(f)return c.push(...f),c},[])};x(V,{name:"AvSpacesLink",slot:"root"})({});x(D,{name:"AvSpacesLink",slot:"AvDateInfo"})({});x($e,{name:"AvSpacesLink",slot:"AvFavoriteHeart"})({});x(Ce,{name:"AvSpacesLink",slot:"IconLink"})({});export{Mr as F,sr as S,Or as a};
