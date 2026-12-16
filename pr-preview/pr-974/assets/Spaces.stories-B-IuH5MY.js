import{j as p}from"./iframe-B384aPez.js";import{P as e}from"./index-DsWoNNdi.js";import{T as o}from"./index-Ckw05yKP.js";import{S as n}from"./index-DzxUvaL6.js";import{Q as d}from"./suspense-CzEckiku.js";import{S as m,u as h,a as S}from"./Spaces-BtmvwWHa.js";import{Q as y}from"./queryClient-iCSJtImR.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-BkjVUc9U.js";import"./useTheme-ww1U2TY_.js";import"./styled-BJ9zdqdj.js";import"./memoTheme-CcMT2Bsm.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-DtKovb68.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-Bbz5TbDq.js";import"./Grid-CL3Td84G.js";import"./isMuiElement-DqgVtJFE.js";import"./styled-CMtRWN-Q.js";import"./Stack-CF1xKPh8.js";import"./Container-ChE1aILn.js";import"./Img-BPCNvqFk.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-Bum0lGnL.js";import"./index-CIf0fwmd.js";import"./___vite-browser-external_commonjs-proxy-nfWvPirE.js";import"./index-CY8VLdQ2.js";import"./index-C0EY-Kjc.js";import"./index-BSgWfHIy.js";import"./IconButton-Dckbvkm0.js";import"./ButtonBase-DgeXloZi.js";import"./useTimeout-CtiSBrQy.js";import"./TransitionGroupContext-Byup8raJ.js";import"./useForkRef-DyLv1rkU.js";import"./useEventCallback-BADunhPx.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BrPoROwM.js";import"./Tooltip-BpIyHHMH.js";import"./useSlot-Byh22vPl.js";import"./mergeSlotProps-DrlQcDyE.js";import"./useControlled-BI7nF9xB.js";import"./getReactElementRef-CYknutzo.js";import"./Portal-DPDutv59.js";import"./utils-CYWGzmHR.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-CTuL-zkT.js";import"./Button-DCvkBzCO.js";import"./index-eIAed0hV.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BNDI0jxQ.js";import"./index-Dn81CZpQ.js";import"./Alert-BslppKlt.js";import"./createSvgIcon-j9GN7y5f.js";import"./Close-Bfdu64sD.js";import"./AlertTitle-Ba9du7ec.js";import"./Dialog-Qvt4RVOH.js";import"./DialogContext-yZ2YjhpH.js";import"./Modal-Ch8SZg7K.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-Dar7RSE6.js";import"./Fade-BU0hCqrn.js";import"./DialogTitle-rLZaorsZ.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-CrV65ucc.js";import"./DialogContent-B5B4w3bh.js";import"./DialogContentText-9CsbdexO.js";import"./index-MVgG_W0q.js";import"./index-LytRzoMH.js";import"./LinearProgress-BU8TiR4L.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
