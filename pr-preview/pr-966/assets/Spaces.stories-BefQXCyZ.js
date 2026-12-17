import{j as p}from"./iframe-8FkEcT6I.js";import{P as e}from"./index-C2vU_2t-.js";import{T as o}from"./index-BGm_ytPu.js";import{S as n}from"./index-ziW4p0Ih.js";import{Q as d}from"./suspense-CNdr1EJJ.js";import{S as m,u as h,a as S}from"./Spaces-CtIaXic8.js";import{Q as y}from"./queryClient-BbAIr12g.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-DHzHN04T.js";import"./useTheme-BVZYpPN7.js";import"./styled-BDaoPkeP.js";import"./memoTheme-C2F4pzxA.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-D2aM746T.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-Cta2HApz.js";import"./Grid-VARx5U3o.js";import"./isMuiElement-D2ZM5MvW.js";import"./styled-WYZz314j.js";import"./Stack-XJHtI-zf.js";import"./Container-BY1_CIf8.js";import"./Img-CB-RWOQi.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-P9h7Zmhl.js";import"./index-4A2FJzmm.js";import"./___vite-browser-external_commonjs-proxy-CZOPE9LX.js";import"./index-CY8VLdQ2.js";import"./index-lVIiQTcz.js";import"./index-C3D6_HTH.js";import"./IconButton-C1tab3Jl.js";import"./ButtonBase-Bw7kG6CK.js";import"./useTimeout-DwwiMoar.js";import"./TransitionGroupContext-DHwmb3MW.js";import"./useForkRef-Bknt8_UT.js";import"./useEventCallback-DQQJtGv7.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Criw4W4c.js";import"./Tooltip-DKN2D2rF.js";import"./useSlot-WMbjaIPL.js";import"./mergeSlotProps-Ded430Q7.js";import"./useControlled-B2Pmr-dA.js";import"./getReactElementRef-DgKOj6Ws.js";import"./Portal-GCbVdyyR.js";import"./utils-KwPREdjo.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BFl85qxR.js";import"./Button-BJZMwRMs.js";import"./index-c0-xqsqG.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-B9B1nEdz.js";import"./index-Bdzj7m8e.js";import"./Alert-BswVCa5c.js";import"./createSvgIcon-D8Guzyzh.js";import"./Close-DiEHqRiz.js";import"./AlertTitle-DOjBuRqY.js";import"./Dialog-CfdrcYTl.js";import"./DialogContext-K2Dvc5Fr.js";import"./Modal-B7rq_Fpd.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-C01_D4po.js";import"./Fade-jlgom09a.js";import"./DialogTitle-B1oEgjQx.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-Djv1htaW.js";import"./DialogContent-B9o3lwPs.js";import"./DialogContentText-CsEAqsPW.js";import"./index-MVgG_W0q.js";import"./index-xrQ7UtZK.js";import"./LinearProgress-oVqbnBJb.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (args: SpacesProps) => {
    return <QueryClientProvider client={queryClient}>
        <Spaces {...args}>
          <SpaceContainer>
            <Stack spacing={2}>
              <Paper>
                <Typography>Space 1 was passed in the props.</Typography>
                <SpaceComponent spaceId="1" />
              </Paper>
              <Paper>
                <Typography>Space 2 was fetched from the api via the spaceId passed in the props.</Typography>
                <SpaceComponent spaceId="2" />
              </Paper>
              <Paper>
                <Typography>Space 3 was not returned.</Typography>
                <SpaceComponent spaceId="3" />
              </Paper>
              <Paper>
                <Typography>Space 11 was fetched from the api via the payerId passed in the props.</Typography>
                <SpaceComponent spaceId="11" />
              </Paper>
            </Stack>
          </SpaceContainer>
        </Spaces>
      </QueryClientProvider>;
  },
  args: {
    spaces: [{
      id: '1',
      configurationId: '1',
      type: 'space',
      name: 'Space 1'
    }],
    spaceIds: ['2'],
    payerIds: ['a']
  }
}`,...i.parameters?.docs?.source}}};const Ap=["_Spaces"];export{i as _Spaces,Ap as __namedExportsOrder,zp as default};
