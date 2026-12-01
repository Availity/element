import{j as p}from"./iframe-CgWeiHbC.js";import{P as e}from"./index-CL4KbuhF.js";import{T as o}from"./index-1fHdsz6T.js";import{S as n}from"./index-D8p15u05.js";import{Q as d}from"./suspense-C3OJWh64.js";import{S as m,u as h,a as S}from"./Spaces-47DHgdJL.js";import{Q as y}from"./queryClient-dvxrenje.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-C8rTIiY9.js";import"./useTheme-X5UaMtsQ.js";import"./styled-DmfqcmCP.js";import"./memoTheme-BtMtmLbU.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-zQJFoIRd.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-HFFTLo3V.js";import"./Grid-Dmi2dGso.js";import"./isMuiElement-BmJOXm9M.js";import"./styled-CHpFePm4.js";import"./Stack-CrVJ2ImG.js";import"./Container-CTmYZ_kq.js";import"./Img-zMf2Nwkr.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-O_0p_wTk.js";import"./index-CjcBglt7.js";import"./___vite-browser-external_commonjs-proxy-BehG4ZU-.js";import"./index-CY8VLdQ2.js";import"./index-DNA01Qwz.js";import"./index-DdrKUElO.js";import"./IconButton-_fxSwIqW.js";import"./ButtonBase-wisSss3G.js";import"./useTimeout-BFEmfHkj.js";import"./TransitionGroupContext-rbrUiv46.js";import"./useForkRef-Dvphpy-p.js";import"./useEventCallback-C0nkACXQ.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BmnuVq1G.js";import"./Tooltip-CbJ6Du2u.js";import"./useSlot-CfnrwJ4U.js";import"./mergeSlotProps-BhCmTjH5.js";import"./useControlled-CZMR7u1a.js";import"./getReactElementRef-D5o7pnjc.js";import"./Portal-BjozSVMb.js";import"./utils-Cv1TDHU1.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-6fSc2y7s.js";import"./Button-D0Ms8rr7.js";import"./index-CiFcexdB.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-ZWAP-fM8.js";import"./index-B9qCcFEM.js";import"./Alert-BXBkAj1-.js";import"./createSvgIcon-DmsrPrJX.js";import"./Close-Dqp7exV-.js";import"./AlertTitle-61KrI1uF.js";import"./Dialog-BroOlnOh.js";import"./DialogContext-BAK84Gq2.js";import"./Modal-8YCnMRD_.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-zi02Jfa7.js";import"./Fade-CG3VH1Dz.js";import"./DialogTitle-Fto06JOG.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-tM_mDuI1.js";import"./DialogContent-Cgm3ZuTc.js";import"./DialogContentText-B4d14I96.js";import"./index-MVgG_W0q.js";import"./index-9JZ1wi8o.js";import"./LinearProgress-BIIIA9-T.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
