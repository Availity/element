import{j as p}from"./iframe-DIuMWNsk.js";import{P as e}from"./index-hG7uxqCB.js";import{T as o}from"./index-DKjuxSaC.js";import{S as n}from"./index-CQEdZrII.js";import{Q as d}from"./suspense-BSwlaZR7.js";import{S as m,u as h,a as S}from"./Spaces-DvUkO2BQ.js";import{Q as y}from"./queryClient-B_WIn9BA.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-BALVjJTi.js";import"./useTheme-C8HpTMJA.js";import"./styled-Cl5tDPc_.js";import"./memoTheme-BQyud-Lb.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-Dh8bQSUH.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-CwqCrppQ.js";import"./Grid-Cfcl0n7K.js";import"./isMuiElement-D9PmcuQn.js";import"./styled-CuEXrvZp.js";import"./Stack-CW04SMyr.js";import"./Container-C-ShaENB.js";import"./Img-DsJVNRad.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-9OLlK9Fj.js";import"./index-DSbo1Fx8.js";import"./___vite-browser-external_commonjs-proxy-DcHydskj.js";import"./index-CY8VLdQ2.js";import"./index-ufvDbGZS.js";import"./index-NCGrCUlk.js";import"./IconButton-BF8RiAiP.js";import"./ButtonBase-C2Z2UXF_.js";import"./useTimeout-DeEsdBaK.js";import"./TransitionGroupContext-C_y3Si3m.js";import"./useForkRef-VbJRJuDm.js";import"./useEventCallback-C_YGY0Ny.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-DUUXCTwb.js";import"./Tooltip-Dega6Rjl.js";import"./useSlot-CK7B-QrU.js";import"./mergeSlotProps-CO4LClqx.js";import"./useControlled-xfmJL83u.js";import"./getReactElementRef-BAanBZOj.js";import"./Portal-DSmt0nxq.js";import"./utils-CC9yEPcX.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-ECY4T5nA.js";import"./Button-BNSiTbqS.js";import"./index-BqcHTYyq.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-DxD84p0n.js";import"./index-BtYvtZA9.js";import"./Alert-Bytv2dkq.js";import"./createSvgIcon-BESXs-lC.js";import"./Close-apz_5l6O.js";import"./AlertTitle-BCt8Hl9M.js";import"./Dialog-CrmD_SnS.js";import"./DialogContext-CTLffGm4.js";import"./Modal-CJakuted.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-DTXt6NWO.js";import"./Fade-DQuG7bi3.js";import"./DialogTitle--sl54xgZ.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-C0U5TqSn.js";import"./DialogContent-DbHtZQeq.js";import"./DialogContentText-epQoMqy7.js";import"./index-MVgG_W0q.js";import"./index-q-zA67-y.js";import"./LinearProgress-D6LJ6VYS.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
