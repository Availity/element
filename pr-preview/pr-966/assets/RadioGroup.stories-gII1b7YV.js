import{j as o}from"./iframe-8FkEcT6I.js";import{C as p}from"./RadioGroup-DF4CRNZ7.js";import{B as m}from"./index-C3D6_HTH.js";import{P as l}from"./index-C2vU_2t-.js";import{T as n}from"./index-BGm_ytPu.js";import{c as e,d as i}from"./index-D42XZoZt.js";import{G as d}from"./index-ziW4p0Ih.js";import{R as u,a as c}from"./Types-KT_38BI3.js";import{u as b,F as f}from"./index.esm-CtZkGfgm.js";import"./preload-helper-PPVm8Dsz.js";import"./FormControl-BFx8c1QM.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-DpOWKDro.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-D2ZM5MvW.js";import"./styled-BDaoPkeP.js";import"./IconButton-C1tab3Jl.js";import"./memoTheme-C2F4pzxA.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-Bw7kG6CK.js";import"./useTimeout-DwwiMoar.js";import"./TransitionGroupContext-DHwmb3MW.js";import"./useForkRef-Bknt8_UT.js";import"./useEventCallback-DQQJtGv7.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Criw4W4c.js";import"./Tooltip-DKN2D2rF.js";import"./useTheme-BVZYpPN7.js";import"./useSlot-WMbjaIPL.js";import"./mergeSlotProps-Ded430Q7.js";import"./useControlled-B2Pmr-dA.js";import"./getReactElementRef-DgKOj6Ws.js";import"./Portal-GCbVdyyR.js";import"./utils-KwPREdjo.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BFl85qxR.js";import"./Button-BJZMwRMs.js";import"./Paper-DHzHN04T.js";import"./Typography-D2aM746T.js";import"./index-MVgG_W0q.js";import"./index-c0-xqsqG.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-B9B1nEdz.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-Cwb6t2yW.js";import"./formControlState-Dq1zat_P.js";import"./Select-tvYHC6wC.js";import"./SelectFocusSourceContext-CH-Ww0vm.js";import"./Popover-J7K0b-xg.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-DKwjCwS7.js";import"./debounce-Be36O1Ab.js";import"./Modal-B7rq_Fpd.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-C01_D4po.js";import"./Fade-jlgom09a.js";import"./List-D27I8x02.js";import"./createSvgIcon-D8Guzyzh.js";import"./OutlinedInput-BjGP-Xra.js";import"./FormHelperText-BeW9yLYe.js";import"./FormControlLabel-N8zOGGAi.js";import"./Switch-6YNoFV6t.js";import"./SwitchBase-BzftUbGZ.js";import"./Radio-C3ztVVU7.js";import"./RadioGroup-Djq15siS.js";import"./FormGroup-CIUamxwX.js";import"./Stack-XJHtI-zf.js";import"./styled-WYZz314j.js";import"./Box-Cta2HApz.js";import"./Divider-DmuAAuDs.js";import"./dividerClasses-qU9lkgJy.js";import"./Grid-VARx5U3o.js";import"./Container-BY1_CIf8.js";const zo={title:"Form Components/Controlled Form/ControlledRadioGroup",component:p,tags:["autodocs"],argTypes:{...c,...u,required:{table:{category:"Input Props"}}},parameters:{controls:{exclude:["max","maxLength","min","minLength","pattern","validate"]}}},t={render:a=>{const r=b();return o.jsx(f,{...r,children:o.jsxs("form",{onSubmit:r.handleSubmit(s=>s),children:[o.jsxs(p,{...a,children:[o.jsx(e,{control:o.jsx(i,{}),label:"N/A",value:"N/A"}),o.jsx(e,{control:o.jsx(i,{}),label:"Yes",value:"Yes"}),o.jsx(e,{control:o.jsx(i,{}),label:"No",value:"No"})]}),o.jsxs(d,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[o.jsx(m,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),o.jsx(m,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?o.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[o.jsx(n,{variant:"h2",children:"Submitted Values"}),o.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledRadioGroup",label:"Radio Group"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledRadioGroupProps) => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledRadioGroup {...args}>
            <FormControlLabel control={<Radio />} label="N/A" value="N/A" />
            <FormControlLabel control={<Radio />} label="Yes" value="Yes" />
            <FormControlLabel control={<Radio />} label="No" value="No" />
          </ControlledRadioGroup>
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledRadioGroup',
    label: 'Radio Group'
  }
}`,...t.parameters?.docs?.source}}};const Eo=["_ControlledRadioGroup"];export{t as _ControlledRadioGroup,Eo as __namedExportsOrder,zo as default};
