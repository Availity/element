import{j as p}from"./iframe-Dh-fWUF0.js";import{P as e}from"./index-Bl1qstA-.js";import{T as o}from"./index-BQyDrAgu.js";import{S as n}from"./index-TOGz-bBL.js";import{Q as d}from"./suspense-F1sdf638.js";import{S as m,u as h,a as S}from"./Spaces-Bh7e38FV.js";import{Q as y}from"./queryClient-CPIz6Nva.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-Dbew9Luy.js";import"./useTheme-BGx6lwNS.js";import"./styled-9B1cU4XM.js";import"./memoTheme-DgWccMyk.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-6GhpU__1.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-ftCmHUD3.js";import"./Grid-CzYK_i4-.js";import"./isMuiElement-CyTE-oyx.js";import"./styled-Cx3W2MIp.js";import"./Stack-ho7kIQCq.js";import"./Container-FznuqRp4.js";import"./Img-DHB8SAKH.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-L__zs6PH.js";import"./index-B6UHy8FL.js";import"./___vite-browser-external_commonjs-proxy-BB1WJuxE.js";import"./index-CY8VLdQ2.js";import"./index-DhU93Mw5.js";import"./index-BrccoWah.js";import"./IconButton-C7r_oq2w.js";import"./ButtonBase-B0jv5Pta.js";import"./useTimeout-DF4ULUML.js";import"./TransitionGroupContext-k3inM1uA.js";import"./useForkRef-D9qWmPFT.js";import"./useEventCallback-DY14pRI-.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-FmV9bqU3.js";import"./Tooltip-3GV-OqDu.js";import"./useSlot-BZgQaZ9n.js";import"./mergeSlotProps-DPC_DWPO.js";import"./useControlled-B-RQaxia.js";import"./getReactElementRef-DcjYD0D8.js";import"./Portal-Bsmgd8p8.js";import"./utils-Dqt_a_8a.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BBxvGbmM.js";import"./Button-DueTLnw-.js";import"./index-C6aZe7L5.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BspBx8IX.js";import"./index-BnQernQb.js";import"./Alert-19kVXtDk.js";import"./createSvgIcon-B_BC655n.js";import"./Close-dnXVB0qR.js";import"./AlertTitle-BjWGzeep.js";import"./Dialog-DxW26o4q.js";import"./DialogContext-kmxEP1y9.js";import"./Modal-6MisMrV-.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-5-8SV1Ir.js";import"./Fade-bghSl7pS.js";import"./DialogTitle-SlUCJUzP.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-CGjHNmxP.js";import"./DialogContent-C9crnS9n.js";import"./DialogContentText-Cb7UC9Pe.js";import"./index-MVgG_W0q.js";import"./index-pV_Vwsxh.js";import"./LinearProgress-D6jKKuTB.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
