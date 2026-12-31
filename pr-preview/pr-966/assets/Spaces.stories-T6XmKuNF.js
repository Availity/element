import{j as p}from"./iframe-Akyif_kJ.js";import{P as e}from"./index-Z1r483Fj.js";import{T as o}from"./index-CN_7b8j_.js";import{S as n}from"./index-C9AslKut.js";import{Q as d}from"./suspense-BqOhJsHv.js";import{S as m,u as h,a as S}from"./Spaces-Cmhre2Oy.js";import{Q as y}from"./queryClient-Cf2kKo4N.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-xQE2rAlv.js";import"./useTheme-CU-m3mq5.js";import"./styled-BZWw2CFZ.js";import"./memoTheme-qmxIQ4vo.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-FySsQQB0.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-D7_P3ttj.js";import"./Grid-DveAs5KW.js";import"./isMuiElement-DKkcxK9i.js";import"./styled-DvPHQ18W.js";import"./Stack-CrsDj4tD.js";import"./Container-CGGhhqdu.js";import"./Img-D8y4qx68.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-D_4g0L4G.js";import"./index-CLlj2l5N.js";import"./___vite-browser-external_commonjs-proxy-CetQTmsz.js";import"./index-CY8VLdQ2.js";import"./index-B7XZw31a.js";import"./index-DZvU3Hu2.js";import"./IconButton-B31PN2aj.js";import"./ButtonBase-Q09GQk8h.js";import"./useTimeout-BtGpDnrK.js";import"./TransitionGroupContext-WkQj1cvZ.js";import"./useForkRef-DTT5PF9b.js";import"./useEventCallback-DfQMfYJx.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BVi2wpTV.js";import"./Tooltip-L3NiaF3l.js";import"./useSlot-Drtt_zIu.js";import"./mergeSlotProps-C33r8Mqn.js";import"./useControlled-Ckn8xOEF.js";import"./getReactElementRef-pzpRJrnL.js";import"./Portal-DjC2crGS.js";import"./utils-CEepg3ir.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-J2hObZn_.js";import"./Button-BDDhK6_u.js";import"./index-mk8DV2VX.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-3tfi4tUo.js";import"./index-AUq8-NEi.js";import"./Alert-Bbysoe5N.js";import"./createSvgIcon-ChsBgcwG.js";import"./Close-CyRvqq5R.js";import"./AlertTitle-DiouczOy.js";import"./Dialog-ChuEEkJP.js";import"./DialogContext-CzCFIyOk.js";import"./Modal-BvzS5kuj.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-BhA8IW4H.js";import"./Fade-Cn2AzItT.js";import"./DialogTitle-DPykJtNI.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-DLmWoo72.js";import"./DialogContent-BST1HodN.js";import"./DialogContentText-DSJ1Zbv_.js";import"./index-MVgG_W0q.js";import"./index-BKOwm2Ht.js";import"./LinearProgress-CmeGvaBQ.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
