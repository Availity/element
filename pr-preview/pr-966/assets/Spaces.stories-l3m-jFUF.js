import{j as p}from"./iframe-Ck8A6HX2.js";import{P as e}from"./index-DW3tuZlg.js";import{T as o}from"./index-Ym31ZQmT.js";import{S as n}from"./index-BY38L2xC.js";import{Q as d}from"./suspense-BkY5j4v8.js";import{S as m,u as h,a as S}from"./Spaces-CQN1Gfcw.js";import{Q as y}from"./queryClient-Bljiq4dd.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-oqRYs48d.js";import"./useTheme-B_L7pxW8.js";import"./styled-DhfmUvp6.js";import"./memoTheme-BWeR59qY.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-BzHr2_c_.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-C_ehpzQw.js";import"./Grid-B9LmbPyx.js";import"./isMuiElement-Bry5Ykw5.js";import"./styled-BXO3mcO8.js";import"./Stack-DnOMQL-S.js";import"./Container-DpdKrPQ_.js";import"./Img-BcnQlKce.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-DuDFrdqc.js";import"./index-Dlzxhcu9.js";import"./___vite-browser-external_commonjs-proxy-CHrKM0li.js";import"./index-CY8VLdQ2.js";import"./index-UpoYATsU.js";import"./index-BxPUIkPp.js";import"./IconButton-5J08Mj8n.js";import"./ButtonBase-DTT-tqm8.js";import"./useTimeout-CTUA0El3.js";import"./TransitionGroupContext-Bdb3tNhS.js";import"./useForkRef-aEE3WoD_.js";import"./useEventCallback-BVhMiPD1.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-D4quAWhU.js";import"./Tooltip-CA3rWo6c.js";import"./useSlot-Y8JeHAnr.js";import"./mergeSlotProps-DJg9jxAN.js";import"./useControlled-BqgD9Bkf.js";import"./getReactElementRef-BqhwdeVp.js";import"./Portal-CYaS5XGM.js";import"./utils-DmAOCkep.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-DnnyyIE9.js";import"./Button-CaTIQj5d.js";import"./index-CS72TZ3_.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Di9kDAUc.js";import"./index-DwghSOR-.js";import"./Alert-Crj2NXgr.js";import"./createSvgIcon-CUYFey3A.js";import"./Close-DheI5qlh.js";import"./AlertTitle-D8t2LINF.js";import"./Dialog-BZMwIEDL.js";import"./DialogContext-BridVjpj.js";import"./Modal-DMK21mOa.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-COHlsbEm.js";import"./Fade-DMuQn-N0.js";import"./DialogTitle-B-PU0wpJ.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-By1q1H8b.js";import"./DialogContent-wu6KAisK.js";import"./DialogContentText-B3Y13yyz.js";import"./index-MVgG_W0q.js";import"./index-CeMDYddy.js";import"./LinearProgress-BKTdYe8K.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
