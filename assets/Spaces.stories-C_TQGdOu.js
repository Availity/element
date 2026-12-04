import{j as p}from"./iframe-BkU53T4l.js";import{P as e}from"./index-RGwa3epy.js";import{T as o}from"./index-CS2gu6cd.js";import{S as n}from"./index-ohe2PDl2.js";import{Q as d}from"./suspense-BhiNiZDv.js";import{S as m,u as h,a as S}from"./Spaces-_7XbfE1W.js";import{Q as y}from"./queryClient-BXrFUdy4.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-D6-M7E2V.js";import"./useTheme-Bog8EVdq.js";import"./styled-99esNAQw.js";import"./memoTheme-Cd9-de7r.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-bszYh8SQ.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-B96LI_0l.js";import"./Grid-BLS0YqIg.js";import"./isMuiElement-DIX3yyPf.js";import"./styled-DWLxreUg.js";import"./Stack-D_M7tJ1g.js";import"./Container-B1P3NTXt.js";import"./Img-7rtzKYnK.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-D430yYsB.js";import"./index-DOOEyGwd.js";import"./___vite-browser-external_commonjs-proxy-CY5tF8j7.js";import"./index-CY8VLdQ2.js";import"./index-B_YjgHOb.js";import"./index-CnfOWSdq.js";import"./IconButton-inatZj9F.js";import"./ButtonBase-Dj7FOKxw.js";import"./useTimeout-Bc3sD9XT.js";import"./TransitionGroupContext-BUU_X3zo.js";import"./useForkRef-ZxxzX6XQ.js";import"./useEventCallback-Cw--V-7I.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-DhT-3VKf.js";import"./Tooltip-gAIzOL7L.js";import"./useSlot-BeKmRYat.js";import"./mergeSlotProps-CmYC7_5y.js";import"./useControlled-Bjt8x-CI.js";import"./getReactElementRef-B7Cihi_P.js";import"./Portal-BwdJxTtw.js";import"./utils-32PDFaga.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BW3xkgL9.js";import"./Button-BhmiHksV.js";import"./index-DWUdtruP.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-C69MZahl.js";import"./index-KnsqyrDo.js";import"./Alert-DqjXruVv.js";import"./createSvgIcon-CK2F1zku.js";import"./Close-B3Ofzpxc.js";import"./AlertTitle-Cup9NWgW.js";import"./Dialog-CMJ6j_8q.js";import"./DialogContext-CwDWiQwK.js";import"./Modal-DKgks7LR.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-BZ1rlJSg.js";import"./Fade-D_Yjrfap.js";import"./DialogTitle-Bi6r6G57.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-LbSrD_3p.js";import"./DialogContent-VfmtiRcR.js";import"./DialogContentText-CuisDVTv.js";import"./index-MVgG_W0q.js";import"./index-Bb-xPdXM.js";import"./LinearProgress-Bsmlmdq0.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
