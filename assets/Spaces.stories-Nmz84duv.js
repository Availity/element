import{j as p}from"./iframe-DEwNl1IT.js";import{P as e}from"./index-QTVHpDTl.js";import{T as o}from"./index-Cbw5ZG8W.js";import{S as n}from"./index-AiP6uNAS.js";import{Q as d}from"./suspense-Q4md8sKC.js";import{S as m,u as h,a as S}from"./Spaces-Cgz5vNF_.js";import{Q as y}from"./queryClient-8fYqkNtt.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-BocgvzFt.js";import"./useTheme-CeJBKDgs.js";import"./styled-DdHYw6NL.js";import"./memoTheme-C6aXkHSj.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-CyI4pVrr.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-DQU2eVjh.js";import"./Grid-CNNmiLPu.js";import"./isMuiElement-DQNYUH2B.js";import"./styled-CvUbM0bz.js";import"./Stack-BdH_g2KO.js";import"./Container-CH-DVXBq.js";import"./Img-B94nVNaA.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-DiJrXzbI.js";import"./index-D8wyTVxl.js";import"./___vite-browser-external_commonjs-proxy-B7E2piVq.js";import"./index-CY8VLdQ2.js";import"./index-CYHvOeqS.js";import"./index-DTc40CnK.js";import"./IconButton-RkphIPYI.js";import"./ButtonBase-QS9N4iZe.js";import"./useTimeout-Bqzidk-z.js";import"./TransitionGroupContext-r6ENrZua.js";import"./useForkRef-a_yXsRRH.js";import"./useEventCallback-D7_boqTZ.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-De-WjXIH.js";import"./Tooltip-BeL3erH5.js";import"./useSlot-XIS2BuMi.js";import"./mergeSlotProps-GV2bM70s.js";import"./useControlled-Cb-TnRBP.js";import"./getReactElementRef-CWyjPX9r.js";import"./Portal-1f_d1lX5.js";import"./utils-DNZV8bY7.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BhFa_Mle.js";import"./Button-CMbTLkUB.js";import"./index-Bmk50wQa.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BmZDOV7P.js";import"./index-B5ETExfg.js";import"./Alert-BKJceGjB.js";import"./createSvgIcon--xgfodYY.js";import"./Close-DYa2SG8U.js";import"./AlertTitle-84aeWrIz.js";import"./Dialog-DZy78Lnn.js";import"./DialogContext-DvTgjGFO.js";import"./Modal-B5Ho5yv3.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-HkbMVcKW.js";import"./Fade-BsxdgwrO.js";import"./DialogTitle-DmN7cWlK.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-Cj1mzDNW.js";import"./DialogContent-BirAb-Ch.js";import"./DialogContentText-BZl_yjLl.js";import"./index-MVgG_W0q.js";import"./index-D2r8ETOD.js";import"./LinearProgress-CiL5Dzfs.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
