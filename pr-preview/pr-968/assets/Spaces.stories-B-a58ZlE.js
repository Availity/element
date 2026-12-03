import{j as p}from"./iframe-CrcGLVvk.js";import{P as e}from"./index-BKnkVvgt.js";import{T as o}from"./index-C2aqIxrC.js";import{S as n}from"./index-P_K2z3wz.js";import{Q as d}from"./suspense-llEOAKtJ.js";import{S as m,u as h,a as S}from"./Spaces-6fNa8UHL.js";import{Q as y}from"./queryClient-B9meOQGS.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-CxZRHQuE.js";import"./useTheme-CpHUuxFr.js";import"./styled-CAv6Cwvf.js";import"./memoTheme-B7DToaOQ.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-CunPPS84.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-BwSR6p7D.js";import"./Grid-_VTgVqaI.js";import"./isMuiElement-s4bY2oQx.js";import"./styled-C-WwLZ0Z.js";import"./Stack-UR4xro09.js";import"./Container-DAQ5mtxY.js";import"./Img-Djzo23Xe.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-BSCwalfK.js";import"./index-Q4uRW9PH.js";import"./___vite-browser-external_commonjs-proxy-DvhErLNY.js";import"./index-CY8VLdQ2.js";import"./index-yJeWA67X.js";import"./index-CdhoJlJC.js";import"./IconButton-QAJW_pwM.js";import"./ButtonBase-D4z_Oc5J.js";import"./useTimeout-CFB_-B2l.js";import"./TransitionGroupContext-CM4pCI8B.js";import"./useForkRef-BK-zK7i-.js";import"./useEventCallback-BZJsM_5Q.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-D0l-C9lG.js";import"./Tooltip-B7iTFHJu.js";import"./useSlot-CMbV7PNb.js";import"./mergeSlotProps-U7hTfiyJ.js";import"./useControlled-D92KEtLh.js";import"./getReactElementRef-V9_q86je.js";import"./Portal-BjmOH2BQ.js";import"./utils-D1FK6Wct.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BTZ5wTmc.js";import"./Button-Bh9og0C_.js";import"./index-DkQayJH2.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-D5X2RMUi.js";import"./index-S6lulVVl.js";import"./Alert-Cch26dvo.js";import"./createSvgIcon-BxrC3rSt.js";import"./Close-DQ6lImOb.js";import"./AlertTitle-CsWd52v-.js";import"./Dialog-BPSQT226.js";import"./DialogContext-Ct7kHhKH.js";import"./Modal-5SrtvBJc.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CX5TK3OU.js";import"./Fade-Bnf7Hwk7.js";import"./DialogTitle-D1rDifkj.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-8gHyufdx.js";import"./DialogContent-DcCpDFWb.js";import"./DialogContentText-BjPkv2Iw.js";import"./index-MVgG_W0q.js";import"./index-BO5TvHrl.js";import"./LinearProgress-BgWuBHfI.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
